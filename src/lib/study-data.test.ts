import { beforeEach, describe, expect, it, vi } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'

/**
 * The study data page and its gate (2026-11). The public half must be public and
 * name nobody; the pack must not be fetchable without the email capture; the one
 * row-level file must not let a row be matched to a site.
 */
const h = vi.hoisted(() => ({ consumeRun: vi.fn(), sendEmail: vi.fn(), ghlUpsertContact: vi.fn(), ghlAddToWorkflow: vi.fn(), capi: vi.fn(), pending: [] as Promise<unknown>[] }))
vi.mock('next/server', async () => {
  const actual = await vi.importActual<typeof import('next/server')>('next/server')
  return { ...actual, after: (fn: () => Promise<void>) => { h.pending.push(fn()) } }
})
vi.mock('@/lib/geo-audit/rate-limit', () => ({ consumeRun: h.consumeRun, identityFor: () => 'caller' }))
vi.mock('@/lib/email', () => ({ sendEmail: h.sendEmail }))
vi.mock('@/lib/ghl', () => ({ ghlUpsertContact: h.ghlUpsertContact, ghlAddToWorkflow: h.ghlAddToWorkflow, ghlUpdateCustomField: vi.fn(), ghlSendEmail: vi.fn() }))
vi.mock('@/lib/reddit-capi', () => ({ sendRedditCapiEvent: h.capi }))
vi.mock('@/lib/meta-capi', () => ({ sendMetaCapiEvent: vi.fn() }))
vi.mock('@/lib/supabase/service', () => ({ createServiceClient: () => ({}) }))
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: { getUser: async () => ({ data: { user: null } }) } }) }))

import { PACK_FILES, PACK_SHA256 } from '@/data/study-pack/files.generated'
import { GET as packGet } from '@/app/api/study/pack/route'
import { POST as leadPost } from '@/app/api/audit/lead/route'
import { signPackToken, verifyPackToken, PACK_TTL_MS } from './study-pack-token'
import { DOCS } from '../app/(marketing)/study/ai-search-readiness-2026/study-docs'

const PUBLIC = join(__dirname, '..', '..', 'public', 'study', 'ai-search-readiness-2026')
const pending = () => Promise.all(h.pending.splice(0))
const leadReq = (body: unknown, host = 'app.bylineseo.com') =>
  new Request('https://x/api/audit/lead', { method: 'POST', headers: { host, 'content-type': 'application/json' }, body: JSON.stringify(body) })

beforeEach(() => {
  vi.clearAllMocks()
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key'
  h.consumeRun.mockResolvedValue({ allowed: true })
  h.sendEmail.mockResolvedValue({ ok: true })
  h.ghlUpsertContact.mockResolvedValue('contact1')
})

describe('the public half: no email, no site named', () => {
  it('the selection rule is the exact file whose hash was published in the pre-registration article on 20 November 2026', () => {
    const buf = readFileSync(join(PUBLIC, 'byline-study-selection-rule.md'))
    expect(createHash('sha256').update(buf).digest('hex')).toBe('575477df8ac51e5f21923da8730af390fdd734cac3f573e71222ede444cb7ab4')
  })

  it('serves each document as a static file, with no gate', () => {
    for (const d of DOCS) expect(readdirSync(PUBLIC)).toContain(d.file)
  })

  it('the released method records contain no domain, and say what was removed', () => {
    for (const f of ['population-a-method.released.md', 'population-b-method.released.md']) {
      const t = readFileSync(join(PUBLIC, f), 'utf8')
      const domains = (t.match(/\b[a-z0-9-]+\.(?:com|io|co\.uk|co|uk|de|ai|net|org|agency|marketing|digital|nl|es)\b/gi) ?? []).filter((x) => !/^(g2\.com|forbes\.com|company\.g2\.com|www\.g2\.com|www\.forbes\.com|co\.uk)$/i.test(x))
      expect(domains).toEqual([])
      expect(t).toMatch(/with site names removed|with company names removed/i)
      expect(t).toMatch(/SHA-256 of the unredacted original/)
    }
  })

  it('the two original hashes shown for the method records are the ones published in the pre-registration article', () => {
    const article = readFileSync(join(__dirname, '..', '..', 'content', 'blog', 'how-we-chose-the-sites-in-our-ai-search-readiness-study.md'), 'utf8')
    for (const d of DOCS) expect(article).toContain(d.originalSha256)
  })
})

describe('the gated half', () => {
  it('refuses a download without a valid grant, and with an expired or forged one', async () => {
    for (const t of [null, 'garbage', signPackToken(Date.now() - PACK_TTL_MS - 1000), signPackToken().slice(0, -3) + 'abc']) {
      const url = `https://x/api/study/pack?file=README.md${t ? `&t=${encodeURIComponent(t)}` : ''}`
      expect((await packGet(new Request(url))).status).toBe(403)
    }
  })

  it('serves a file with a valid grant, and only files in the pack', async () => {
    const t = encodeURIComponent(signPackToken())
    const ok = await packGet(new Request(`https://x/api/study/pack?file=study-tables.md&t=${t}`))
    expect(ok.status).toBe(200)
    expect(ok.headers.get('content-disposition')).toMatch(/attachment/)
    expect(ok.headers.get('cache-control')).toMatch(/no-store/)
    expect(await ok.text()).toBe(PACK_FILES['study-tables.md'].body)
    for (const f of ['../../package.json', '__proto__', 'constructor', 'toString', 'nope.csv']) {
      expect((await packGet(new Request(`https://x/api/study/pack?file=${encodeURIComponent(f)}&t=${t}`))).status).toBe(404)
    }
  })

  it('a grant lasts a week', () => {
    expect(verifyPackToken(signPackToken(1_000_000), 1_000_000 + PACK_TTL_MS - 1)).toBe(true)
    expect(verifyPackToken(signPackToken(1_000_000), 1_000_000 + PACK_TTL_MS + 1)).toBe(false)
  })

  it('the pack hashes shown on the page match the files', () => {
    for (const [name, f] of Object.entries(PACK_FILES)) expect(createHash('sha256').update(f.body).digest('hex')).toBe(PACK_SHA256[name])
  })
})

describe('the email capture, using the free tools\' route', () => {
  it('gives the download links at once, tags the lead, sends the pack email, and sends nothing from the audit flow', async () => {
    const res = await leadPost(leadReq({ email: 'reader@example.com', source: 'study_data' }))
    const body = await res.json()
    await pending()
    expect(body.ok).toBe(true)
    expect(body.downloads.map((d: { file: string }) => d.file)).toEqual(['README.md', 'study-tables.md', 'rows-anonymised.csv', 'exclusions-anonymised.csv'])
    for (const d of body.downloads) expect(verifyPackToken(new URL(d.url).searchParams.get('t'))).toBe(true)
    expect(h.ghlUpsertContact.mock.calls[0][0].tags).toEqual(expect.arrayContaining(['study_lead', 'source_study_data']))
    expect(h.sendEmail).toHaveBeenCalledTimes(1)
    expect(h.sendEmail.mock.calls[0][0].subject).toMatch(/data pack/)
    expect(h.sendEmail.mock.calls[0][0].text).not.toMatch(/Welcome to Byline|keyword research|articles scored/i)
  })

  it('production links point at app.bylineseo.com whatever host the request arrived on', async () => {
    const res = await leadPost(leadReq({ email: 'reader@example.com', source: 'study_data' }, 'evil.example.com'))
    for (const d of (await res.json()).downloads) expect(d.url.startsWith('https://app.bylineseo.com/api/study/pack?')).toBe(true)
    await pending()
  })

  it('refuses a bad address, and stops when the limit is hit', async () => {
    expect((await leadPost(leadReq({ email: 'nope', source: 'study_data' }))).status).toBe(400)
    h.consumeRun.mockResolvedValue({ allowed: false })
    expect((await leadPost(leadReq({ email: 'reader@example.com', source: 'study_data' }))).status).toBe(429)
    expect(h.sendEmail).not.toHaveBeenCalled()
  })
})

describe('the rows cannot be matched back to a site', () => {
  const lines = PACK_FILES['rows-anonymised.csv'].body.trim().split('\n')
  const rows = lines.slice(1).map((l) => l.split(','))

  it('is 148 rows of exactly four columns: a random id and three coarse fields', () => {
    expect(lines[0]).toBe('row_id,population,outcome,retrievable_band')
    expect(rows).toHaveLength(148)
    expect(rows.every((r) => r.length === 4 && /^r[0-9a-f]{6}$/.test(r[0]))).toBe(true)
    expect(new Set(rows.map((r) => r[0])).size).toBe(148)
  })

  it('every group of rows sharing the same values has at least five rows', () => {
    const groups = new Map<string, number>()
    for (const [, pop, outcome, band] of rows) groups.set(`${pop}|${outcome}|${band}`, (groups.get(`${pop}|${outcome}|${band}`) ?? 0) + 1)
    expect(Math.min(...groups.values())).toBeGreaterThanOrEqual(5)
  })

  it('agrees with the numbers already public: 148 audited, 136 scored, 12 withheld, 102 and 46 by population', () => {
    expect(rows.filter((r) => r[2] === 'scored')).toHaveLength(136)
    expect(rows.filter((r) => r[2] === 'withheld')).toHaveLength(12)
    expect(rows.filter((r) => r[1] === 'A')).toHaveLength(102)
    expect(rows.filter((r) => r[1] === 'B')).toHaveLength(46)
  })

  it('is not in source order: it is not sorted by population', () => {
    const pops = rows.map((r) => r[1]).join('')
    expect(pops).not.toBe([...pops].sort().join(''))
  })

  it('the README and the study page report the same matching test', () => {
    const readme = PACK_FILES['README.md'].body
    const page = readFileSync(join(__dirname, '..', 'app', '(marketing)', 'study', 'ai-search-readiness-2026', 'page.tsx'), 'utf8').replace(/\s+/g, ' ')
    expect(readme).toContain('136 of 148 rows are the only one of their kind')
    expect(readme).toContain('143 of 148 share their values with fewer than five rows')
    expect(page).toContain('136 of the 148 rows are the only one of their kind')
    expect(page).toContain('143 share their values with fewer than five rows')
  })

  it('no file in the pack contains a domain name', () => {
    for (const [, f] of Object.entries(PACK_FILES)) {
      expect(f.body.match(/\b[a-z0-9-]+\.(?:com|io|co\.uk|co|uk|de|ai|net|org|agency|marketing|digital|nl|es)\b/gi) ?? []).toEqual([])
    }
  })
})

describe('the study page states the method, and no retracted claim', () => {
  const page = readFileSync(join(__dirname, '..', 'app', '(marketing)', 'study', 'ai-search-readiness-2026', 'page.tsx'), 'utf8').replace(/\s+/g, ' ').replace(/&apos;/g, "'")

  it('describes the two-score model, the control, the vantage, and failures kept as data', () => {
    expect(page).toMatch(/Access \(30 points\), Parseability \(25\), Chunkability \(25\) and Extractability \(20\)/)
    expect(page).toMatch(/six signals: named authorship, entity resolution, brand-claim proximity, original evidence, proprietary terms, and freshness and provenance/)
    expect(page).toMatch(/never folded into the Retrievable number/)
    expect(page).toMatch(/requested as an ordinary browser and then with the published user-agent string of each of six crawlers/)
    expect(page).toMatch(/server in Virginia, in the United States/)
    expect(page).toMatch(/held as unresolved in the study ledger, not dropped/)
    expect(page).toMatch(/140 rows were scored on engine 2026\.16 and 8 on 2026\.15/)
  })

  it('does not claim to measure AI visibility or predict citation', () => {
    expect(page).toMatch(/does not measure whether any AI engine retrieved, indexed or cited a site, and it does not predict citation/)
    expect(page).not.toMatch(/AI visibility/i)
  })

  it('carries none of the retracted claims, on the page or in the pack', () => {
    const everything = page + ' ' + Object.values(PACK_FILES).map((f) => f.body).join(' ')
    for (const banned of [/forrester/i, /\b57%/, /0\.000%/, /AI Overviews up 16/i, /none (of them )?query an engine/i, /unchanged pages/i]) expect(everything).not.toMatch(banned)
  })
})

describe('the numbers match what the public was already told', () => {
  const tables = PACK_FILES['study-tables.md'].body
  it('148 audited, 136 scored, none at full chunkability marks, access 96.3% with 77 of 97 at full marks', () => {
    expect(tables).toMatch(/Population A \(agencies\) \| 104 \| 102 \| 97 \| 5 \| 2/)
    expect(tables).toMatch(/Population B \(software companies\) \| 46 \| 46 \| 39 \| 7 \| 0/)
    expect(tables).toMatch(/Population A \(agencies\) \| Access \| 30 \| 28\.9 \| 96\.3 \| 100 \| 77 \|/)
    expect(tables).toMatch(/All \| Chunkability \| 25 \| 15\.6 \| 62\.4 \| 60 \| 0 \|/)
    expect(tables).toMatch(/Highest chunkability score: 23 of 25\. Sites at 25: 0\./)
    expect(tables).toMatch(/140 rows were scored on engine 2026\.16 and 8 on 2026\.15/)
  })
})
