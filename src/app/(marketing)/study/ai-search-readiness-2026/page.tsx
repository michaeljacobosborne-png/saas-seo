import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL, graph, jsonLdString, organizationNode, websiteNode } from '@/lib/structured-data'
import { PACK_SHA256 } from '@/data/study-pack/files.generated'
import { STUDY_FILES } from '@/lib/study-lead'
import StudyShell from './StudyShell'
import StudyPackForm from './StudyPackForm'
import { DOCS, STUDY_BASE, docPublicPath, readDoc } from './study-docs'

/**
 * The data behind the AI search readiness study, on a permanent URL. Two halves:
 * the selection rule and both method records are public and need no email, because
 * the study survives scrutiny only if anyone can check how its sites were chosen
 * without asking permission; the anonymised data pack is behind the same email
 * capture the free tools use. No site is named anywhere on this page or in either half.
 */
export const dynamic = 'force-static'

const URL_PATH = STUDY_BASE
export const metadata: Metadata = {
  title: 'AI search readiness study: the selection rule, the method records and the data',
  description:
    'The pre-registered selection rule and both population method records for Byline\'s study of 148 homepages, free to read with no email, plus the anonymised data pack. No site is named.',
  alternates: { canonical: `${SITE_URL}${URL_PATH}` },
}

const jsonLd = graph(organizationNode(), websiteNode(), {
  '@type': 'WebPage',
  '@id': `${SITE_URL}${URL_PATH}#page`,
  url: `${SITE_URL}${URL_PATH}`,
  name: 'AI search readiness study: the selection rule, the method records and the data',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  publisher: { '@id': `${SITE_URL}/#organization` },
})

const playfair = { fontFamily: 'var(--font-playfair, "Playfair Display", serif)' }
const h2 = 'text-2xl sm:text-3xl font-bold text-[#1C1917] mb-4 leading-tight'
const code = 'font-mono text-[12px] break-all text-[#57534E]'

export default function StudyHubPage() {
  const docs = DOCS.map((d) => ({ d, info: readDoc(d) }))
  return (
    <StudyShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <main className="max-w-3xl mx-auto px-6 pt-16 pb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B87333] mb-4">Study data</p>
        <h1 style={playfair} className="text-[36px] sm:text-[44px] font-bold leading-[1.1] tracking-tight mb-6">
          AI search readiness study: how the sites were chosen, and the data
        </h1>
        <p className="text-lg text-[#57534E] leading-relaxed mb-6">
          In November 2026 Byline audited the homepages of 148 sites: 102 agencies that sell AI search optimisation and 46 software
          companies taken from a named public ranking. This page holds what the study stands on. The selection rule and both method
          records are public and need no email. The anonymised data pack is below them.
        </p>
        <p className="text-[17px] text-[#57534E] leading-relaxed mb-14">
          No site is named on this page, in the records or in the data pack. The audit ran once, on 12 November 2026, from a server in
          Virginia, in the United States. It records what each site served to our request, not whether any AI engine retrieved or cited it.
        </p>

        <div className="space-y-14 text-[17px] text-[#57534E] leading-relaxed">
          <section>
            <h2 style={playfair} className={h2}>How was each site audited?</h2>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Who was audited.</strong> Population A is 104 agencies found with 13 fixed search queries on 8 November 2026, of
                which 102 were audited. Population B is software companies taken in order from a named public ranking, ranks 1 to 50 with
                four removed because they are not software businesses, leaving 46. The rule for both was written before any site was
                audited, and the only reasons a site could be dropped were fixed in advance. No site was dropped for its result.
              </li>
              <li>
                <strong>Two scores, never blended.</strong> <em>Retrievable</em> is a number out of 100 across four pillars: Access (30
                points), Parseability (25), Chunkability (25) and Extractability (20). It asks whether a page can be fetched, parsed and
                lifted as a clean passage. <em>Citable</em> is a band, not a number: strong, adequate, weak, absent, or unable to assess
                (shown as unverified in the tables), drawn from six signals: named authorship, entity resolution, brand-claim proximity,
                original evidence, proprietary terms, and freshness and provenance. Citability is heuristic, so it is never folded into
                the Retrievable number.
              </li>
              <li>
                <strong>A plain-browser control on every site.</strong> Each site was requested as an ordinary browser and then with the
                published user-agent string of each of six crawlers. If the browser request itself is refused, nothing about that
                site&apos;s crawler rows can be attributed, so every row is recorded as unknown, never as blocked.
              </li>
              <li>
                <strong>One place, one day.</strong> Every request came from a server in Virginia, in the United States, on 12 November
                2026, so each site was asked from the same place. A site that answers differently elsewhere is recorded as what Virginia
                was served.
              </li>
              <li>
                <strong>Failures are data, not gaps.</strong> A site that refused our page request, or whose content only appears after
                JavaScript runs, is counted and kept: it gets no score (not a zero) and is reported as withheld. Twelve of the 148 are
                withheld. Two further agencies could not be audited at all and are held as unresolved in the study ledger, not dropped:
                one sits behind a bot-protection challenge that returns HTTP 307 with no redirect target, and the other answers from
                outside the United States but closes the connection every time from the Virginia server.
              </li>
              <li>
                <strong>The engine version is mixed, and labelled as such.</strong> 140 rows were scored on engine 2026.16 and 8 on
                2026.15. The pack gives the counts and does not pretend to be one version.
              </li>
              <li>
                <strong>What it measures.</strong> What each site&apos;s server returned to our request, at that time. It does not measure
                whether any AI engine retrieved, indexed or cited a site, and it does not predict citation.
              </li>
            </ul>
          </section>

          <section>
            <h2 style={playfair} className={h2}>What can be read without an email?</h2>
            <p className="mb-6">
              The three documents below. The selection rule was written on 8 November 2026, before any site was audited, and is
              published exactly as it was saved. The two method records have the names of sites removed.
            </p>
            <ul className="space-y-6">
              {docs.map(({ d, info }) => (
                <li key={d.slug} className="rounded-xl border border-[#E7E0D6] bg-white p-5">
                  <Link href={`${STUDY_BASE}/${d.slug}`} className="text-xl font-bold text-[#B87333] underline" style={playfair}>{d.title}</Link>
                  <p className="mt-2 text-base">{d.blurb}</p>
                  <p className="mt-3 text-sm">
                    <a href={docPublicPath(d)} className="text-[#B87333] underline" download>Download the file</a>
                    {' · '}{(info.bytes / 1024).toFixed(1)} KB · written {d.written}
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-wide text-[#78716C]">SHA-256 of the file you download</p>
                  <p className={code}>{info.sha256}</p>
                  {d.verbatim ? (
                    <p className="mt-2 text-sm">This is the file exactly as saved. Its hash was published in the pre-registration article on 20 November 2026, before any result.</p>
                  ) : (
                    <>
                      <p className="mt-3 text-xs uppercase tracking-wide text-[#78716C]">SHA-256 of the unredacted original, as published in the pre-registration article on 20 November 2026</p>
                      <p className={code}>{d.originalSha256}</p>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 style={playfair} className={h2}>What was changed between the records and what is published?</h2>
            <p className="mb-4">
              On 20 November 2026, before any result was published, Byline published SHA-256 hashes of five working files so the records
              could be checked later, and said any change would be published beside the old hash. The audit itself had run on 12 November,
              and the rule and records were written on 8 and 9 November, before it. These are the changes.
            </p>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>The selection rule is unchanged.</strong> It is the same bytes as the hash published in the pre-registration article on 20 November 2026, before any result, including
                its section of two open questions for Michael, which are left in. Both were answered afterwards: Population B was taken from
                G2&apos;s 2026 Best Global Software Companies, and the targets of 100 sites each were not met. The agency search found 104
                qualifying agencies. The software list was readable only as far as rank 54, so it was cut at rank 50 and four companies that
                are not software businesses were removed, leaving 46.
              </li>
              <li>
                <strong>The two method records have names removed, so their hashes differ from the published ones.</strong> The originals
                name every agency, company and domain they discuss. Each removal is replaced by a plain description in square brackets,
                and the only text added is marked as a release note. No number, query, rule, count or reason was changed. The four
                software companies that were excluded are described, not named or ranked, because naming them would identify the 46 that
                stayed. The hashes of the unredacted originals are shown above.
              </li>
              <li>
                <strong>The two site lists (104 rows and 46 rows) are not released.</strong> They name every site. Their hashes were
                published in that article on 20 November 2026 and still apply to the files held privately.
              </li>
              <li>
                <strong>The Population A record&apos;s tallies of country and size were written before the final list was frozen.</strong> The
                final list has 56 agencies in the United States, 17 in the United Kingdom, 9 in India, 4 each in Australia and Germany, 2
                each in Spain and Ukraine, one each in seven further countries, and 3 unknown (104 in all). By team size it has 3 solo, 52
                small, 29 mid-sized, 13 large and 7 unknown. The record gives 52 for the United States and 55 small; size is a
                low-confidence inference from public pages either way.
              </li>
              <li>
                <strong>&ldquo;One homepage&rdquo; is the Retrievable half only.</strong> The rule says the audit is of one page per domain.
                Retrievable reads the homepage. The Citable half also reads up to three linked pages (About, blog, case studies), so one
                to four pages were inspected per site.
              </li>
              <li>
                <strong>The engine version is mixed.</strong> The rule says engine 2026.15. After a defect was found and fixed, 140 of the
                148 rows were re-scored on 2026.16 and 8 were not. Among the 140, no Citable band changed and one agency&apos;s Retrievable
                score moved from 67 to 70.
              </li>
              <li>
                <strong>Two agencies could not be audited and are published as unresolved, not dropped.</strong> Neither reason is one the
                rule allows for dropping a site. One sits behind a bot-protection challenge that returns HTTP 307 with no redirect target.
                The other answers from outside the United States and closes the connection from the Virginia server.
              </li>
            </ul>
          </section>

          <section>
            <h2 style={playfair} className={h2}>What is behind the email, and why is it thin where it is?</h2>
            <p className="mb-4">
              The data pack holds the aggregate tables behind every figure in the article (coverage, the Retrievable distribution, the four
              pillars with per-check results, the Citable bands and six signals, and the crawler tables), the exclusion log with every
              candidate described and none named, and one row-level file.
            </p>
            <p className="mb-4">
              The row-level file has only three fields: a random id, the population, and a coarse Retrievable band. That is deliberate.
              Anyone can run Byline&apos;s free analyzer on a site and get the same fields this study recorded, and the membership of
              Population B is public, so a precise row could be matched to a company by running the analyzer down the list. We tested it.
              On the full-precision record 136 of the 148 rows are the only one of their kind, and 143 share their values with fewer than
              five rows. On the released record the smallest group of rows sharing identical values is 5. Adding any further field broke
              that, so none was added. The pack&apos;s README sets out the test.
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-8">
              {STUDY_FILES.map((f) => (
                <li key={f.file}>
                  <span className="font-semibold text-[#1C1917]">{f.file}</span>: {f.label.replace(/^[^:]*: /, '')}
                  <span className={`block ${code}`}>SHA-256 {PACK_SHA256[f.file]}</span>
                </li>
              ))}
            </ul>
            <StudyPackForm />
          </section>

          <section>
            <h2 style={playfair} className={h2}>What does this not show?</h2>
            <p>
              Whether any AI engine retrieved, indexed or cited any of these sites. The requests carried each vendor&apos;s published
              user-agent string but did not come from that vendor&apos;s address ranges, so a refusal may be bot verification working
              as intended. Neither population is random. The scoring rubric is Byline&apos;s own and has had no outside validation.
            </p>
          </section>
        </div>
      </main>
    </StudyShell>
  )
}
