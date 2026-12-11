import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { organizationNode, PRODUCT_SUMMARY } from '@/lib/structured-data'

/**
 * What the public pages tell a reader or a scraper about the product (2026-11-25).
 * A prospecting tool read the live site and called Byline an "AI SEO content
 * writing platform": the structured data led with keyword research and content
 * generation, and several closing lines still sold drafts. These guard the pieces
 * that went stale.
 */
const ROOT = join(__dirname)
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|mdx?)$/.test(f) && !/\.test\./.test(f) ? [p] : []
  })
const files = walk(ROOT)
const read = (p: string) => readFileSync(p, 'utf8')

describe('public pages', () => {
  it('no page hardcodes a copyright year: it goes stale the day the year turns', () => {
    const offenders = files.filter((f) => /(©|&copy;)\s*20\d\d/.test(read(f)))
    expect(offenders).toEqual([])
  })

  // /audit joined on 2026-12-09: its closing line now points at the plans too, like the other two.
  it('the analyzer and audit pages do not close by selling generated drafts as the paid product', () => {
    const offenders = files.filter((f) => /(geo-analyzer|ao-analyzer|[\\/]audit[\\/])/.test(f) && /sign up to generate a draft/i.test(read(f)))
    expect(files.some((f) => /[\\/]\(marketing\)[\\/]audit[\\/]page\.tsx$/.test(f))).toBe(true)
    expect(offenders).toEqual([])
  })

  it('the homepage structured data does not say "free trial"', () => {
    expect(read(join(ROOT, 'page.tsx'))).not.toMatch(/Free trial available/)
  })

  it('the homepage workflow is no longer Research, Generate, Optimize', () => {
    const src = read(join(ROOT, 'page.tsx'))
    expect(src).not.toMatch(/Step 1: Research|Step 2: Generate|Step 3: Optimize|From keyword to scored draft/)
  })

  it('every page footer reads the current year and Byline, the same on every page', () => {
    // Pages and layouts only: the footer of a transactional email (api/audit/lead) is not a page.
    const lines = files.filter((f) => !/[\\/]api[\\/]|[\\/]lib[\\/]/.test(f)).flatMap((f) => (read(f).match(/(?:©|&copy;)[^<\n]*/g) ?? []).map((l) => [f, l] as const))
    expect(lines.length).toBeGreaterThan(5)
    const bad = lines.filter(([, l]) => !/getFullYear\(\)\} Byline$/.test(l.trim()))
    expect(bad).toEqual([])
  })
})

describe('who Byline is operated by', () => {
  it('Terms and Privacy open by saying Byline is operated by Peacock Creative Services LLC, before any section', () => {
    for (const page of ['terms', 'privacy']) {
      const src = read(join(ROOT, '(marketing)', page, 'page.tsx'))
      const top = src.slice(src.indexOf('<h1'), src.indexOf('<section'))
      expect(top).toMatch(/Byline is operated by <strong>Peacock Creative Services LLC<\/strong>/)
    }
  })

  it('no page footer names the legal entity', () => {
    const footers = files.filter((f) => !/[\\/]api[\\/]|[\\/]lib[\\/]/.test(f)).flatMap((f) => read(f).match(/(?:©|&copy;)[^<\n]*/g) ?? [])
    expect(footers.filter((l) => /Peacock/.test(l))).toEqual([])
  })
})

describe('what the homepage structured data says Byline is', () => {
  const src = read(join(ROOT, 'page.tsx'))
  const list = src.slice(src.indexOf('featureList: ['), src.indexOf(']', src.indexOf('featureList: [')))
  const features = [...list.matchAll(/'([^']+)'/g)].map((m) => m[1])

  it('leads with the crawler probe, scoring and monitoring; article drafting is bundled and last but one', () => {
    expect(features[0]).toMatch(/^Crawler access probe/)
    expect(features[1]).toMatch(/^Retrievable score/)
    expect(features[3]).toMatch(/^Daily crawler access checks/)
    const draft = features.findIndex((f) => /Article drafting/.test(f))
    expect(draft).toBeGreaterThan(features.findIndex((f) => /Daily crawler access/.test(f)))
    expect(features.slice(0, 5).join(' ')).not.toMatch(/keyword research|content generation|drafting/i)
  })

  it('the description does not make drafting articles part of what Byline is', () => {
    const desc = src.slice(src.indexOf('description: `${PRODUCT_SUMMARY}'), src.indexOf('offers:'))
    expect(desc).toContain('PRODUCT_SUMMARY')
    expect(desc).not.toMatch(/draft|article|keyword/i)
  })

  it('the Organization node carries the same one-sentence description', () => {
    expect(organizationNode().description).toBe(PRODUCT_SUMMARY)
    expect(PRODUCT_SUMMARY).toMatch(/^Byline requests a page as six AI crawlers and as an ordinary browser/)
  })

  it('the "six" is documented next to where it is written', () => {
    expect(read(join(ROOT, '..', 'lib', 'structured-data.ts'))).toMatch(/if the crawler set changes, change this number/)
    expect(src).toMatch(/must change if the crawler set does/)
  })
})

describe('page titles (2026-12-09)', () => {
  // The root layout adds " | Byline" to every page title, so a page that adds it
  // itself is served as "... | Byline | Byline". Open Graph and Twitter titles are
  // not templated, and the site name already rides along with them.
  const titles = files.flatMap((f) =>
    [...read(f).matchAll(/\btitle:\s*(['"`])((?:(?!\1).)*)\1/g)].map((m) => [f, m[2]] as const),
  )

  it('finds the metadata titles it is meant to check', () => {
    expect(titles.length).toBeGreaterThan(10)
  })

  it('no page title carries the brand suffix the template already adds', () => {
    const bad = titles.filter(([, t]) => !t.startsWith('%s') && /\|\s*Byline(\s+Blog)?\s*$/.test(t))
    expect(bad).toEqual([])
  })

  it('the blog index title does not name Byline before the template does', () => {
    const src = read(join(ROOT, 'blog', 'layout.tsx'))
    const def = src.match(/default:\s*'([^']+)'/)?.[1] ?? ''
    expect(def).not.toBe('')
    expect(def).not.toMatch(/Byline/)
  })

  it('no page calls Byline an "AI SEO Platform"', () => {
    expect(files.filter((f) => /AI SEO Platform/i.test(read(f)))).toEqual([])
  })
})

describe('/llms.txt', () => {
  it('opens with the name and a summary that matches the homepage structured data', async () => {
    const { LLMS_TXT } = await import('@/lib/llms-txt')
    expect(LLMS_TXT.startsWith('# Byline\n\n> ' + PRODUCT_SUMMARY)).toBe(true)
    const home = read(join(ROOT, 'page.tsx'))
    const desc = home.match(/description: `\$\{PRODUCT_SUMMARY\} ([^`]+)`/)?.[1]
    expect(desc).toBeTruthy()
    expect(LLMS_TXT).toContain(desc!)
    expect(LLMS_TXT).toMatch(/does not measure AI visibility and does not predict rankings/)
  })

  it('links the product pages and the study with absolute URLs, and leaves the old SEO-writing posts out', async () => {
    const { LLMS_TXT } = await import('@/lib/llms-txt')
    for (const p of ['/geo-analyzer', '/ao-analyzer', '/audit', '/pricing', '/about', '/study/ai-search-readiness-2026']) {
      expect(LLMS_TXT).toContain(`(https://app.bylineseo.com${p})`)
    }
    expect(LLMS_TXT).not.toMatch(/\]\(\//)
    expect(LLMS_TXT).not.toMatch(/surfer-seo|best-ai-seo-tools|ai-powered-seo-tools|against-chatgpt-and-perplexity-not-just-google/)
  })

  it('is served by a route the proxy and robots leave open', () => {
    expect(read(join(ROOT, 'llms.txt', 'route.ts'))).toMatch(/text\/plain/)
    expect(read(join(ROOT, 'robots.ts'))).not.toMatch(/llms/)
  })
})
