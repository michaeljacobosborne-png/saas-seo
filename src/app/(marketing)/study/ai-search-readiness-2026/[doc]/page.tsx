import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { marked } from 'marked'
import { SITE_URL } from '@/lib/structured-data'
import StudyShell from '../StudyShell'
import { DOCS, STUDY_BASE, docBySlug, docPublicPath, readDoc } from '../study-docs'

/**
 * One of the public study documents, rendered from the same file that can be
 * downloaded and hashed. No email, no gate, no site named.
 */
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return DOCS.map((d) => ({ doc: d.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const doc = docBySlug((await params).doc)
  if (!doc) return {}
  return {
    title: `${doc.title} | AI search readiness study`,
    description: doc.blurb,
    alternates: { canonical: `${SITE_URL}${STUDY_BASE}/${doc.slug}` },
  }
}

const playfair = { fontFamily: 'var(--font-playfair, "Playfair Display", serif)' }

const PROSE = `
.study-doc { color: #44403c; font-size: 16px; line-height: 1.7; overflow-wrap: anywhere; }
.study-doc h1 { font-size: 30px; line-height: 1.15; font-weight: 700; color: #1c1917; margin: 0 0 20px; }
.study-doc h2 { font-size: 22px; font-weight: 700; color: #1c1917; margin: 40px 0 12px; }
.study-doc h3 { font-size: 18px; font-weight: 700; color: #1c1917; margin: 28px 0 8px; }
.study-doc p { margin: 0 0 14px; }
.study-doc ul, .study-doc ol { margin: 0 0 14px 22px; }
.study-doc ul { list-style: disc; } .study-doc ol { list-style: decimal; }
.study-doc li { margin: 4px 0; }
.study-doc code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; background: #f1ebe0; padding: 1px 5px; border-radius: 4px; }
.study-doc blockquote { border-left: 3px solid #b87333; background: #f7f0e4; margin: 0 0 20px; padding: 12px 16px; border-radius: 0 8px 8px 0; }
.study-doc blockquote p:last-child { margin-bottom: 0; }
.study-doc hr { border: 0; border-top: 1px solid #e7e0d6; margin: 28px 0; }
.study-doc a { color: #b87333; text-decoration: underline; }
.study-doc table { width: 100%; border-collapse: collapse; margin: 0 0 20px; font-size: 14px; display: block; overflow-x: auto; }
.study-doc th, .study-doc td { border: 1px solid #e7e0d6; padding: 8px 10px; text-align: left; vertical-align: top; }
.study-doc th { background: #f1ebe0; color: #1c1917; }
`

export default async function StudyDocPage({ params }: { params: Promise<{ doc: string }> }) {
  const doc = docBySlug((await params).doc)
  if (!doc) notFound()
  const info = readDoc(doc)
  const html = marked.parse(info.text, { async: false }) as string
  const idx = DOCS.findIndex((d) => d.slug === doc.slug)
  const next = DOCS[idx + 1]
  return (
    <StudyShell>
      <main className="max-w-3xl mx-auto px-6 pt-12 pb-20">
        <p className="text-sm mb-6">
          <Link href={STUDY_BASE} className="text-[#B87333] underline">← AI search readiness study: the data</Link>
        </p>

        <div className="rounded-xl border border-[#E7E0D6] bg-white p-5 mb-10 text-[15px] text-[#57534E] leading-relaxed">
          <p className="font-semibold text-[#1C1917] mb-2">{doc.title}</p>
          {doc.verbatim ? (
            <p>
              The file exactly as saved on {doc.written}, before any site was audited. Its SHA-256 is the hash published in the pre-registration article on 20 November 2026, before any result.
            </p>
          ) : (
            <p>
              The released copy of a record written on {doc.written}. Names of sites are removed and replaced by plain descriptions in
              square brackets; nothing else is changed except additions marked as release notes. The hash below is of this released copy, not of
              the unredacted original.
            </p>
          )}
          <p className="mt-3 text-xs uppercase tracking-wide text-[#78716C]">SHA-256 of the file</p>
          <p className="font-mono text-[12px] break-all">{info.sha256}</p>
          {!doc.verbatim && (
            <>
              <p className="mt-3 text-xs uppercase tracking-wide text-[#78716C]">SHA-256 of the unredacted original, as published in the pre-registration article on 20 November 2026</p>
              <p className="font-mono text-[12px] break-all">{doc.originalSha256}</p>
            </>
          )}
          <p className="mt-3">
            <a href={docPublicPath(doc)} className="text-[#B87333] underline" download>Download {doc.file}</a>
          </p>
        </div>

        <style dangerouslySetInnerHTML={{ __html: PROSE }} />
        <article className="study-doc" style={{ fontFamily: 'inherit' }} dangerouslySetInnerHTML={{ __html: html }} />

        <nav className="mt-14 pt-6 border-t border-[#E7E0D6] flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link href={STUDY_BASE} className="text-[#B87333] underline">All study documents and the data pack</Link>
          {next && (
            <Link href={`${STUDY_BASE}/${next.slug}`} className="text-[#B87333] underline" style={playfair}>Next: {next.title} →</Link>
          )}
        </nav>
      </main>
    </StudyShell>
  )
}
