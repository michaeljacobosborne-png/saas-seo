import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PACK_FILES } from '@/data/study-pack/files.generated'

/**
 * The study article, the data pack and the short videos already public must say the
 * same thing. A video went out stating 148 audited, 136 scored, no site at full
 * chunkability marks, and agency access at 96% with 77 of 97 at full marks; a second
 * stated original evidence absent from 73 of 102 agencies and 31 of 46 software
 * companies. Each fact below is asserted in BOTH the article and the pack.
 */
const article = readFileSync(join(__dirname, '..', '..', 'content', 'blog', 'ai-search-readiness-study-access-solved-quotability-not.md'), 'utf8').replace(/\s+/g, ' ')
const pack = PACK_FILES['study-tables.md'].body

const FACTS: { what: string; article: RegExp; pack: RegExp }[] = [
  { what: '148 audited', article: /audited the homepages of 148 sites/, pack: /^## 1\. Coverage[\s\S]*?Population A \(agencies\) \| 104 \| 102 \| 97 \| 5 \| 2[\s\S]*?Population B \(software companies\) \| 46 \| 46 \| 39 \| 7 \| 0/m },
  { what: '136 scored, 12 withheld', article: /136 were scored \(97 agencies, 39 software companies\)\. The other 12 are withheld/, pack: /\| 97 \| 5 \| 2 \|[\s\S]*\| 39 \| 7 \| 0 \|/ },
  { what: 'no site at full chunkability marks, best 23 of 25', article: /not one of the 136 scored sites earned full marks for it/, pack: /Highest chunkability score: 23 of 25\. Sites at 25: 0\./ },
  { what: 'access 96.3% of points for agencies, 98% for software companies', article: /96\.3% of its points on average for agencies and 98% for software companies/, pack: /Population A \(agencies\) \| Access \| 30 \| 28\.9 \| 96\.3 \|[\s\S]*Population B \(software companies\) \| Access \| 30 \| 29\.4 \| 98 \|/ },
  { what: '77 of 97 agencies and 34 of 39 software companies at full access marks', article: /77 of 97 agencies and 34 of 39 software companies/, pack: /\| Access \| 30 \| 28\.9 \| 96\.3 \| 100 \| 77 \|[\s\S]*\| Access \| 30 \| 29\.4 \| 98 \| 100 \| 34 \|/ },
  { what: 'shares of lost points: access 4.3, parseability 19.7, extractability 35.6, chunkability 40.3', article: /access accounts for 4\.3%[\s\S]*parseability[\s\S]*19\.7%[\s\S]*extractability for 35\.6%,[\s\S]*chunkability for 40\.3%/, pack: /\| All \| 4\.3% \| 19\.7% \| 40\.3% \| 35\.6% \|/ },
  { what: 'median Retrievable 81 vs 72', article: /median Retrievable score was 81 for the 97 agencies[\s\S]*and 72 for the 39 software companies/, pack: /Population A \(agencies\) \| 97 \| 54 \| 70 \| 81 \| 87 \| 97[\s\S]*Population B \(software companies\) \| 39 \| 48 \| 66\.5 \| 72 \| 75\.5 \| 89/ },
  { what: 'chunkability means 64.8% and 57.2%', article: /Agencies\s+scored 64\.8% of it on average and software companies 57\.2%/, pack: /Population A \(agencies\) \| Chunkability \| 25 \| 16\.2 \| 64\.8 \|[\s\S]*Population B \(software companies\) \| Chunkability \| 25 \| 14\.3 \| 57\.2 \|/ },
  { what: 'heading hierarchy 58 of 136, sections 43 of 136, block length 4 of 135', article: /58 of 136 sites earned full\s+marks[\s\S]*43 of 136 sites earned full\s+marks[\s\S]*4 of the 135 sites/, pack: /\(chunkability\/chunk-hierarchy\) \| 12 \| 82\.4% \| 40 of 97 \| 18 of 39 \| 58 of 136[\s\S]*\(chunkability\/chunk-sections\) \| 8 \| 56\.3% \| 39 of 97 \| 4 of 39 \| 43 of 136[\s\S]*\(chunkability\/chunk-lengths\) \| 5 \| 25\.2% \| 3 of 96 \| 1 of 39 \| 4 of 135/ },
  { what: 'server-rendered content full marks 53 of 97 vs 7 of 39; question coverage 31 of 97 vs 1 of 39', article: /53 of 97\s+agencies earned full\s+marks against 7 of 39 software companies[\s\S]*31 of 97\s+agencies earned full marks against 1 of 39/, pack: /parse-server-text\) \| 12 \| 76\.2% \| 53 of 97 \| 7 of 39[\s\S]*extract-questions\) \| 6 \| 46\.8% \| 31 of 97 \| 1 of 39/ },
  { what: 'robots permits origin refuses: 12.0% of 92 and 11.8% of 34', article: /12\.0% of the 92 agencies and 11\.8% of\s+the 34 software companies/, pack: /Population A \(agencies\) \| 92 \| 11 \(12\.0%\) \|[\s\S]*Population B \(software companies\) \| 34 \| 4 \(11\.8%\)/ },
  { what: 'browser request refused: 9.8% vs 26.1%, p = 0.013', article: /9\.8% of agencies against 26\.1% of software\s+companies \(Fisher p = 0\.013/, pack: /baselineRefused \| 10\/102 \(9\.8%\) \| 12\/46 \(26\.1%\) \| 0\.0134/ },
  { what: 'Citable bands 27 / 80 / 29 / 3, 9 unverified', article: /27 landed in the strong band, 80 adequate, 29 weak and\s+3 absent, with 9 that could not be verified/, pack: /\| All \| 148 \| 27 \| 80 \| 29 \| 3 \| 9 \|/ },
  { what: 'original evidence absent from 73 of 102 agencies and 31 of 46 software companies', article: /absent from 73 of the 102 audited agencies and 31 of the 46 audited\s+software companies/, pack: /Original evidence was absent from 73 of 102 audited agencies and 31 of 46 audited software companies/ },
  { what: 'engine mix 140 and 8', article: /140 of the 148 rows were re-scored on 2026\.16 and 8 rows\s+were not/, pack: /140 rows were scored on engine 2026\.16 and 8 on 2026\.15/ },
]

describe('the article and the data pack say the same thing', () => {
  for (const f of FACTS) {
    it(f.what, () => {
      expect(article, 'article').toMatch(f.article)
      expect(pack, 'pack').toMatch(f.pack)
    })
  }

  it('the article links the study data page and every internal link it makes is to a page that exists', () => {
    const src = readFileSync(join(__dirname, '..', '..', 'content', 'blog', 'ai-search-readiness-study-access-solved-quotability-not.md'), 'utf8')
    expect(src).toContain('(/study/ai-search-readiness-2026)')
    for (const m of src.matchAll(/\]\((\/study\/[^)]+)\)/g)) {
      expect(['/study/ai-search-readiness-2026', '/study/ai-search-readiness-2026/selection-rule', '/study/ai-search-readiness-2026/population-a-method', '/study/ai-search-readiness-2026/population-b-method']).toContain(m[1])
    }
  })

  it('names no site and does not claim the pack marks the engine version per row', () => {
    expect(article).not.toMatch(/says so on every row/)
    // The only domains the article may carry are the public ranking the population came from and our own site.
    const domains = (article.match(/\b[a-z0-9-]+\.(?:com|io|ai|agency|co\.uk)\b/gi) ?? []).filter((d) => !['g2.com', 'bylineseo.com'].includes(d.toLowerCase()))
    expect(domains).toEqual([])
  })
})
