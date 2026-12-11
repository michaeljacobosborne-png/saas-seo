// Builds the gated data pack for the AI search readiness study, with no site named and no row that can be
// matched back to a site. Writes src/data/study-pack/files.generated.ts and prints the anonymity test.
//
//   node scripts/study/build-public-pack.mjs <study dir> <reports dir>
//
// <study dir>   byline-study-2026.16-final (sites.jsonl, byline-study-analysis-data.json)
// <reports dir> the stored per-site reports of the run (for the per-check chunkability results)
//
// Aggregate tables are read from the analysis pack's data file, whitelisted by key, and every figure that is also
// computed here is asserted equal. The row file is derived from sites.jsonl and is deliberately thin: see ROWS below.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { randomBytes, createHash } from 'node:crypto'

const [studyDir, reportsDir] = process.argv.slice(2)
if (!studyDir || !reportsDir) throw new Error('usage: build-public-pack.mjs <study dir> <reports dir>')
const S = readFileSync(join(studyDir, 'sites.jsonl'), 'utf8').trim().split('\n').map(JSON.parse)
const R = JSON.parse(readFileSync(join(studyDir, 'byline-study-analysis-data.json'), 'utf8'))
const audited = S.filter((s) => s.status === 'audited' && s.row)
const POPS = ['A', 'B']
const label = { A: 'Population A (agencies)', B: 'Population B (software companies)', all: 'All' }
const fail = (m) => { throw new Error('pack check failed: ' + m) }
const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) fail(`${what}: ${JSON.stringify(a)} vs ${JSON.stringify(b)}`) }

// ---------- the one row file: three fields, because that is all that survives the matching test ----------
const retrBand = (n) => (n < 70 ? 'under 70' : n < 80 ? '70 to 79' : '80 or more')
const rows = audited.map((s) => ({
  population: s.population,
  outcome: s.row.scoreWithheld ? 'withheld' : 'scored',
  retrievable_band: s.row.scoreWithheld ? '' : retrBand(s.row.retrievable),
}))
// Matching test. A reader can run Byline's free analyzer, and Population B's membership is public (ranks 1 to 50 of a
// named list minus four), so any value the analyzer shows is a key. A row is safe to release only if at least K rows
// of its population share exactly its released values.
const K = 5
const classKey = (r) => `${r.population}|${r.outcome}|${r.retrievable_band}`
const classes = new Map()
for (const r of rows) classes.set(classKey(r), (classes.get(classKey(r)) ?? 0) + 1)
const classSizes = [...classes.entries()].sort((a, b) => a[1] - b[1])
if (classSizes[0][1] < K) fail(`smallest equivalence class is ${classSizes[0][1]} (${classSizes[0][0]}), need at least ${K}`)
// the same test on the full-precision record, to show why it could not be released
const fullKey = (s) => [s.population, s.row.retrievable, JSON.stringify(Object.values(s.row.pillars).map((p) => p.score)), s.row.citable.band, JSON.stringify(s.row.citable.signals)].join('|')
const fullClasses = new Map()
for (const s of audited) fullClasses.set(fullKey(s), (fullClasses.get(fullKey(s)) ?? 0) + 1)
const fullUnique = audited.filter((s) => fullClasses.get(fullKey(s)) === 1).length
const fullUnder5 = audited.filter((s) => fullClasses.get(fullKey(s)) < K).length

// shuffled order and random ids, so neither carries the source order (Population B's order is a public ranking)
const shuffled = [...rows]
for (let i = shuffled.length - 1; i > 0; i--) {
  const j = randomBytes(4).readUInt32BE() % (i + 1)
  ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
}
const ids = new Set()
const nextId = () => { for (;;) { const id = 'r' + randomBytes(3).toString('hex'); if (!ids.has(id)) { ids.add(id); return id } } }
const rowsCsv = ['row_id,population,outcome,retrievable_band', ...shuffled.map((r) => [nextId(), r.population, r.outcome, r.retrievable_band].join(','))].join('\n') + '\n'

// ---------- per-check results from the stored reports ----------
const files = readdirSync(reportsDir)
const latest = (key) => {
  const stem = key.replace(':', '_')
  const f = files.filter((x) => x.startsWith(stem + '.attempt')).sort().pop()
  if (!f) fail('no stored report for a scored row')
  return JSON.parse(readFileSync(join(reportsDir, f), 'utf8')).report
}
const scored = audited.filter((s) => !s.row.scoreWithheld)
const checks = {}
let pillarMismatch = 0
for (const s of scored) {
  const rep = latest(s.key)
  for (const g of rep.retrievability.groups) {
    let sum = 0
    for (const c of g.checks) {
      const k = `${g.id}/${c.id}`
      const a = (checks[k] ??= { name: c.name, max: c.maxScore, A: { n: 0, sum: 0, full: 0 }, B: { n: 0, sum: 0, full: 0 } })
      if (c.scored) { const b = a[s.population]; b.n++; b.sum += c.score; if (c.score === c.maxScore) b.full++ }
      sum += c.score ?? 0
    }
    if (g.id in s.row.pillars && sum !== s.row.pillars[g.id].score) pillarMismatch++
  }
}
if (pillarMismatch > 1) fail(`per-check results disagree with the stored pillar scores on ${pillarMismatch} pillar readings (expected at most 1, the one row re-scored on 2026.16)`)

// ---------- the numbers the public has already been told ----------
const total = audited.length
eq(total, 148, 'audited')
eq(scored.length, 136, 'scored')
eq(R.score.all.scored, 136, 'analysis scored')
eq(R.pillars.all.chunkability.atFullMarks, 0, 'sites at full chunkability marks')
eq(R.pillars.A.access.atFullMarks, 77, 'agencies at full access marks')
eq(R.pillars.A.access.meanPctOfMax, 96.3, 'agency access mean')
eq(R.pillars.A.n, 97, 'scored agencies')
eq(R.engineRows['2026.16'], 140, 'rows on 2026.16')
eq(R.engineRows['2026.15'], 8, 'rows on 2026.15')
for (const p of POPS) {
  eq(rows.filter((r) => r.population === p && r.outcome === 'scored').length, R.score[p].scored, `scored ${p}`)
  eq(rows.filter((r) => r.population === p).length, R.score[p].audited, `audited ${p}`)
}

// ---------- tables ----------
const out = []
const md = (...l) => out.push(...l)
const table = (head, body) => { md('| ' + head.join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|', ...body.map((r) => '| ' + r.join(' | ') + ' |'), '') }
const pct = (n, d) => (d ? `${((100 * n) / d).toFixed(1)}%` : 'n/a')
const G = ['A', 'B', 'all']
const TOK = ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'ClaudeBot', 'GPTBot', 'CCBot']
const PILLARS = [['access', 'Access', 30], ['parseability', 'Parseability', 25], ['chunkability', 'Chunkability', 25], ['extractability', 'Extractability', 20]]
const SIGNALS = ['named-authorship', 'entity-resolution', 'brand-proximity', 'original-evidence', 'proprietary-terms', 'freshness-provenance']
const BANDS = ['strong', 'adequate', 'weak', 'absent', 'unverified']

md('# AI search readiness study: data tables', '',
  'Aggregate tables for the 148 homepages audited on 12 November 2026. No site is named. Figures are counts, medians and percentages; the only row-level file is `rows-anonymised.csv` (see `README.md` for why it is so thin).', '',
  `**Engine version is mixed.** ${R.engineRows['2026.16']} rows were scored on engine 2026.16 and ${R.engineRows['2026.15']} on 2026.15. Do not read the pack as one version.`, '',
  '## 1. Coverage', '')
table(['Population', 'In file', 'Audited', 'Scored', 'Score withheld', 'Not audited'], POPS.map((p) => [label[p], R.status[p].inFile, R.status[p].audited, R.score[p].scored, R.score[p].withheld, R.status[p].inFile - R.status[p].audited]))
md('Withheld means the engine could not read enough of the page to score it. A withheld row is not scored as zero and is left out of every distribution below.', '', 'Why the withheld rows were withheld:', '')
table(['Population', 'Reason', 'Sites'], POPS.flatMap((p) => Object.entries(R.withheld[p]).map(([k, v]) => [label[p], k, v])))
md('## 2. Retrievable score (out of 100; scored sites only)', '')
table(['Group', 'Scored', 'Min', 'Q1', 'Median', 'Q3', 'Max', 'Mean'], G.map((g) => { const x = R.score[g]; return [label[g], x.scored, x.min, x.q1, x.median, x.q3, x.max, x.mean] }))
md('Number of sites by score band (bands chosen so that each cell is empty or has at least five sites):', '')
const bandOf = (n) => (n < 70 ? 'under 70' : n < 80 ? '70 to 79' : n < 90 ? '80 to 89' : '90 or more')
table(['Group', 'Under 70', '70 to 79', '80 to 89', '90 or more'], POPS.map((p) => {
  const c = {}
  for (const s of scored.filter((x) => x.population === p)) c[bandOf(s.row.retrievable)] = (c[bandOf(s.row.retrievable)] ?? 0) + 1
  return [label[p], c['under 70'] ?? 0, c['70 to 79'] ?? 0, c['80 to 89'] ?? 0, c['90 or more'] ?? 0]
}))
md(`Median difference, agencies minus software companies: ${(R.score.A.median - R.score.B.median)} points. Mann-Whitney U, two-sided, unadjusted: z = 4.271, p = 0.00002. The two groups were chosen differently and neither is random; see the article.`, '')
md('## 3. The four pillars (scored sites only)', '', 'Pillar maxima are Access 30, Parseability 25, Chunkability 25, Extractability 20. They are Byline\'s own rubric and have had no outside validation.', '')
table(['Group', 'Pillar', 'Max', 'Mean points', 'Mean % of max', 'Median % of max', 'Sites at full marks', 'Sites under half', 'Mean points lost'], G.flatMap((g) => PILLARS.map(([k, name, max]) => { const x = R.pillars[g][k]; return [label[g], name, max, x.mean, x.meanPctOfMax, x.medianPctOfMax, x.atFullMarks, x.below50pct, x.meanPointsLost] })))
md('Share of all points lost, by pillar (scored sites):', '')
table(['Group', 'Access', 'Parseability', 'Chunkability', 'Extractability'], G.map((g) => [label[g], ...PILLARS.map(([k]) => `${R.pillars[g].shareOfLostPoints[k]}%`)]))
md('Which pillar was lowest for each site, as a share of its maximum (ties counted for every tied pillar, so rows can add to more than the number of sites):', '')
table(['Group', 'Access', 'Parseability', 'Chunkability', 'Extractability'], G.map((g) => [label[g], ...PILLARS.map(([k]) => R.pillars[g].lowestPillarCount[k] ?? 0)]))
md('### Per-check results (read from the stored per-site reports)', '', 'These come from the stored reports of the run, which were written on engine 2026.15. The pillar totals in the stored reports agree with the scored rows on every pillar but at most one reading (the one re-scored row).', '')
table(['Check', 'Pillar max', 'Mean % of max (all scored)', 'Sites at full marks, agencies', 'Sites at full marks, software companies', 'Sites at full marks, all'], Object.entries(checks).filter(([, c]) => c.max > 0).map(([k, c]) => {
  const n = c.A.n + c.B.n, sum = c.A.sum + c.B.sum
  return [`${c.name} (${k})`, c.max, `${pct(sum, n * c.max)}`, `${c.A.full} of ${c.A.n}`, `${c.B.full} of ${c.B.n}`, `${c.A.full + c.B.full} of ${n}`]
}))
const chunkTotals = scored.map((s) => s.row.pillars.chunkability.score)
const chunkDist = {}
for (const p of POPS) chunkDist[p] = Object.fromEntries([['0 to 9', 0], ['10 to 14', 0], ['15 to 19', 0], ['20 to 23', 0], ['24 to 25', 0]])
for (const s of scored) { const v = s.row.pillars.chunkability.score; const b = v < 10 ? '0 to 9' : v < 15 ? '10 to 14' : v < 20 ? '15 to 19' : v < 24 ? '20 to 23' : '24 to 25'; chunkDist[s.population][b]++ }
eq(Math.max(...chunkTotals), 23, 'highest chunkability score')
md('Chunkability points (out of 25), number of sites by band:', '')
table(['Group', '0 to 9', '10 to 14', '15 to 19', '20 to 23', '24 to 25'], POPS.map((p) => [label[p], ...Object.values(chunkDist[p])]))
md(`Highest chunkability score: ${Math.max(...chunkTotals)} of 25. Sites at 25: 0.`, '')

md('## 4. Citable (all audited sites)', '', '"Unverified" means the engine could not assess the site\'s linked pages. Citable reads the homepage and up to three linked pages (About, blog, case studies).', '')
table(['Group', 'Audited', 'Strong', 'Adequate', 'Weak', 'Absent', 'Unverified'], G.map((g) => [label[g], R.citable[g].n, ...BANDS.map((b) => R.citable[g].bands[b])]))
for (const g of POPS) {
  md(`Six signals, ${label[g]}, all audited sites:`, '')
  table(['Signal', ...BANDS.map((b) => b[0].toUpperCase() + b.slice(1))], SIGNALS.map((sg) => [sg, ...BANDS.map((b) => R.citable[g].signals[sg][b])]))
}
md('Named authorship and original evidence among the sites that could be verified:', '')
table(['Group', 'Verified', 'Named authorship (strong / adequate / weak / absent)', 'Original evidence (strong / adequate / weak / absent)'], POPS.map((g) => [label[g], R.citable[g].verifiedN, ['strong', 'adequate', 'weak', 'absent'].map((b) => R.citable[g].signalsAmongVerified['named-authorship'][b]).join(' / '), ['strong', 'adequate', 'weak', 'absent'].map((b) => R.citable[g].signalsAmongVerified['original-evidence'][b]).join(' / ')]))
md('Original evidence was absent from ' + `${R.citable.A.signals['original-evidence'].absent} of ${R.citable.A.n} audited agencies and ${R.citable.B.signals['original-evidence'].absent} of ${R.citable.B.n} audited software companies; none was rated strong in either group. "Absent" means not found on the one to four pages inspected, by the engine's heuristic.`, '')

md('## 5. Crawler access (sites whose probe ran)', '', 'Each site was requested from a server in Virginia, United States, as a plain browser (the control) and with each of six crawlers\' published user-agent strings. The requests did not come from those vendors\' own addresses, so a refusal may be bot verification working as intended. This is what each origin served to our request at that time, not what any engine retrieved or cited.', '')
table(['Group', 'Probe ran', 'Robots.txt permits, origin refuses', 'Vendor asymmetry', 'Browser request refused', 'Score withheld'], G.map((g) => { const x = R.access[g]; return [label[g], x.probeRan, x.robotsPermitsOriginRefuses, x.vendorAsymmetry, x.baselineRefused, x.scoreWithheld] }))
md('Rates, with Fisher exact two-sided p (unadjusted):', '')
table(['Measure', 'Agencies', 'Software companies', 'p'], Object.entries(R.crosscut.fisher).map(([k, v]) => [k, `${v.A} (${pct(...v.A.split('/').map(Number))})`, `${v.B} (${pct(...v.B.split('/').map(Number))})`, v.pTwoSided]))
md('The same two crawler-rule rates, restricted to sites where the browser request was served (the only sites whose crawler rows can be attributed):', '')
table(['Group', 'Sites', 'Robots.txt permits, origin refuses', 'Vendor asymmetry'], POPS.map((p) => { const a = R.crosscut.attributable[p]; return [label[p], a.n, `${a.robotsPermitsOriginRefuses} (${pct(a.robotsPermitsOriginRefuses, a.n)})`, `${a.vendorAsymmetry} (${pct(a.vendorAsymmetry, a.n)})`] }))
md(`Fisher p, agencies vs software companies, attributable base: robots permits and origin refuses ${R.crosscut.attributable.robotsPermitsOriginRefusesFisher}; vendor asymmetry ${R.crosscut.attributable.vendorAsymmetryFisher}.`, '')
md('Sites where the browser request itself was refused or unanswered, by what that request returned:', '')
table(['Group', 'Browser request returned', 'Sites', 'Score withheld', 'Scored'], G.flatMap((g) => Object.entries(R.crosscut.byBaselineStatus[g]).map(([k, v]) => [label[g], k, v.n, v.withheld, v.scored])))
md('Crawler served the page, by crawler token (agencies / software companies):', '')
table(['Crawler', 'Served (A)', 'Rate-limited (A)', 'Not attributable (A)', 'Served (B)', 'Rate-limited (B)', 'Not attributable (B)'], TOK.map((t) => { const a = R.tokens.A[t], b = R.tokens.B[t]; return [t, `${a.served} of ${a.n}`, a.rateLimited, a.notAttributable, `${b.served} of ${b.n}`, b.rateLimited, b.notAttributable] }))
md('Some 429 (rate-limited) answers are partly this study\'s own request rate: about ten sites had also received repeated smoke-test requests from the same server earlier that day.', '')

md('## 6. Localisation and pages inspected', '', `${R.localised.flagged.length} sites were flagged as possibly serving a localised version (a non-English page language, a locale-path redirect, or a redirect to another host); ${R.localised.noLangDeclared} audited sites declare no page language. Scores with the flagged sites excluded:`, '')
table(['Group', 'Scored', 'Median', 'Access % of max', 'Parseability %', 'Chunkability %', 'Extractability %'], G.map((g) => { const x = R.scoreExcludingLocalised[g]; const m = x.pillarMeanPctOfMax; return [label[g], x.n, x.median, m.access, m.parseability, m.chunkability, m.extractability] }))
md('Pages inspected per site (the homepage plus up to three linked pages for the Citable signals):', '')
table(['Group', '1', '2', '3', '4'], POPS.map((p) => [label[p], ...['1', '2', '3', '4'].map((k) => R.pagesInspected[p][k] ?? 0)]))


// ---------- exclusions, anonymised ----------
const exCsv = [
  'population,label,stage,found_via,reason',
  'A,candidate 1,excluded before audit,Q6,Software or SaaS product not an agency: an AI search visibility tracking and optimisation tool with self-serve monthly plans and an app login',
  'A,candidate 2,excluded before audit,Q5,Could not verify: homepage and service page returned HTTP 403 bot-verification pages on every attempt (a verification failure not a judgement)',
  'A,candidate 3,excluded before audit,Q7,Homepage unreachable: one domain redirects to a registrar for-sale page and the other returns an empty body',
  'A,candidate 4,excluded before audit,Q6,Software or SaaS product not an agency: an AEO platform sold to agencies with feature pages integrations and white-label dashboards',
  'A,candidate 5,excluded before audit,Q8,Software or SaaS product not an agency: a self-serve AI visibility tracker with login and per-seat plans',
  'A,candidate 6,excluded before audit,Q11,No GEO or AEO service page: the site carries only roundups of top agencies and its SEO page makes no GEO or AEO offer',
  'A,candidate 7,excluded before audit,Q11,Domain not found: named in a press-release-style listicle as a GEO firm in a European city and no website could be found',
  'A,candidate 8,excluded before audit,Q11,Domain not found: named in a press-release-style listicle as a GEO and digital-PR agency in a European city and neither candidate domain had a site',
  'A,candidate 9,excluded before audit,Q12,No GEO or AEO service page exists: a video production and photography business that appeared only because it publishes an article about AEO firms',
  'A,candidate 10,excluded before audit,Q13,No service page: a one-person practice whose only client-facing GEO offer sits inside its about page (borderline)',
  'B,company 1,excluded before audit,,Criterion 4 not B2B SaaS: a diversified consumer internet conglomerate whose main domain is a consumer page',
  'B,company 2,excluded before audit,,Criterion 4 not B2B SaaS: a diversified technology conglomerate whose main domain is a mixed consumer and business storefront',
  'B,company 3,excluded before audit,,Criterion 4 not B2B SaaS: a payments network and financial services business',
  'B,company 4,excluded before audit,,Criterion 4 not B2B SaaS: a freelance labour marketplace',
  'A,unresolved 1,not audited after three attempts,,Returned HTTP 307 on every attempt from a bot-protection service: a JavaScript interstitial that computes a cookie and reloads with no redirect target',
  'A,unresolved 2,not audited after three attempts,,Answered 200 to a plain request from outside the United States but closed the connection on every attempt from the Virginia server (so vantage matters)',
].join('\n') + '\n'
for (const p of POPS) {
  const x = S.filter((s) => s.population === p && s.status !== 'audited').length
  const mine = exCsv.split('\n').filter((l) => l.startsWith(p + ',unresolved')).length
  if (p === 'A') eq(mine, x, 'unaudited agencies match the unresolved lines')
  else eq(0, x, 'unaudited software companies')
}

// ---------- README ----------
const readme = `# AI search readiness study: data pack

Byline, November 2026. 148 homepages audited on 12 November 2026: 102 agencies that sell AI search optimisation (Population A) and 46 software companies taken from a named public ranking (Population B). No site is named in this pack, and none can be recovered from it. This README says how that was checked.

## What is in the pack
- \`study-tables.md\`: aggregate tables for every measure in the article. Coverage, Retrievable distribution, the four pillars with per-check results, Citable bands and the six signals, crawler access, localisation.
- \`rows-anonymised.csv\`: one row per audited site, 148 rows, with a random id, the population, whether the site was scored or withheld, and a coarse Retrievable band. Three fields, and the reason is below.
- \`exclusions-anonymised.csv\`: every candidate excluded before audit, and the two sites that could not be audited, each described and none named.

The selection rule and both method records are public and need no email: they are on the study page.

## Engine version
Mixed. ${R.engineRows['2026.16']} rows were scored on engine 2026.16 and ${R.engineRows['2026.15']} on 2026.15. After a defect was found and fixed, the 140 were re-scored and 8 were not. Among the 140 re-scored rows no Citable band changed and one agency's Retrievable score moved from 67 to 70. The pack does not mark which rows are which, because a per-row marker narrows identification; the counts above are the whole disclosure.

## Why the row file is so thin
Anyone can run Byline's free analyzer on a site and get the same fields this study recorded. Population B's membership is public (ranks 1 to 50 of a named ranking, four removed), so a published row with full precision could be matched to a company by running the analyzer on the list. We tested that.

- On the full-precision record (population, Retrievable score, the four pillar scores, the Citable band and the six signals), **${fullUnique} of ${total} rows are the only one of their kind** and ${fullUnder5} of ${total} share their values with fewer than five rows. That record cannot be released.
- On the released record (population, outcome, and one of three Retrievable bands) the smallest group of rows sharing identical values is **${classSizes[0][1]}**, and every one of the ${classes.size} groups has at least ${K} rows. A row therefore matches at least ${K - 1} other sites of the same population.
- Adding any further field (a Citable group, a chunkability group, an access flag) put rows into groups smaller than five, so none was added. Everything else is in the aggregate tables.
- Row ids are random, and the rows are shuffled, because the source order of Population B is a public ranking.

The aggregate tables report medians, minimums and maximums, as the article does. A published minimum or maximum is one site's value and someone could look for it; the pack does not hide that.

## Limits that apply to every number
- One vantage: a server in Virginia, United States. A site that serves something else elsewhere is recorded as what Virginia was served.
- Claimed identities, not real crawlers: each request carried a vendor's published user-agent string but did not come from that vendor's address ranges.
- One pass, 12 November 2026, over about two hours. No repeat measurements.
- What each origin served to our request at that time. Not what any engine retrieved, indexed or cited. Readiness is not visibility.
- The rubric (Access 30, Parseability 25, Chunkability 25, Extractability 20) is Byline's own and has had no outside validation.
- Neither population is a random sample.

## Using the data
Quote it and link the study page. Please do not try to identify sites from it: the study's commitment to every site in it is that it names nobody.
`
const sha = (t) => createHash('sha256').update(t).digest('hex')
const filesOut = {
  'README.md': { mime: 'text/markdown; charset=utf-8', body: readme },
  'study-tables.md': { mime: 'text/markdown; charset=utf-8', body: out.join('\n') },
  'rows-anonymised.csv': { mime: 'text/csv; charset=utf-8', body: rowsCsv },
  'exclusions-anonymised.csv': { mime: 'text/csv; charset=utf-8', body: exCsv },
}
mkdirSync(join(process.cwd(), 'src/data/study-pack'), { recursive: true })
writeFileSync(join(process.cwd(), 'src/data/study-pack/files.generated.ts'),
  '// Generated by scripts/study/build-public-pack.mjs. Do not edit. No site is named in any of these files.\n' +
  'export const PACK_FILES: Record<string, { mime: string; body: string }> = ' + JSON.stringify(filesOut, null, 2) + '\n\n' +
  `export const PACK_SHA256: Record<string, string> = ${JSON.stringify(Object.fromEntries(Object.entries(filesOut).map(([k, v]) => [k, sha(v.body)])), null, 2)}\n`)
console.log(`anonymity: smallest released class ${classSizes[0][1]} of ${classes.size} classes; full-precision rows unique ${fullUnique}/${total}, in classes under ${K}: ${fullUnder5}/${total}`)
console.log('pillar readings disagreeing with the stored reports:', pillarMismatch)
console.log('files:', Object.entries(filesOut).map(([k, v]) => `${k} ${v.body.length}b`).join(', '))
