import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'

/**
 * The public half of the study: the selection rule and the two population method
 * records. They are static files in /public so anyone can fetch and hash them
 * without going through a page. No site is named in any of them.
 *
 * The selection rule is the file exactly as saved on 8 November 2026, before any
 * site was audited: its hash is the one published in the pre-registration article.
 * The two method records name sites in their originals, so the released copies have
 * the names removed; the hash of each unredacted original, as published in the
 * pre-registration article, is kept here beside the hash of the released copy.
 */
export const STUDY_BASE = '/study/ai-search-readiness-2026'
export const STUDY_PUBLIC_DIR = '/study/ai-search-readiness-2026'

export interface StudyDoc {
  slug: 'selection-rule' | 'population-a-method' | 'population-b-method'
  title: string
  file: string
  /** One line for the hub. */
  blurb: string
  verbatim: boolean
  /** SHA-256 of the unredacted original, as published in the pre-registration article. */
  originalSha256: string
  written: string
}

export const DOCS: StudyDoc[] = [
  {
    slug: 'selection-rule',
    title: 'Selection rule (the pre-registration)',
    file: 'byline-study-selection-rule.md',
    blurb: 'Written on 8 November 2026, before any site was audited: the question, both populations, the only reasons a site may be dropped, what is measured, and the commitment that no site is named.',
    verbatim: true,
    originalSha256: '575477df8ac51e5f21923da8730af390fdd734cac3f573e71222ede444cb7ab4',
    written: '8 November 2026',
  },
  {
    slug: 'population-a-method',
    title: 'Population A method record (agencies)',
    file: 'population-a-method.released.md',
    blurb: 'The 13 exact search queries, the verification procedure, the 114 candidates and 10 exclusions with reasons, the borderline calls and the known biases of the agency population.',
    verbatim: false,
    originalSha256: '7cfcc6b22a74d318a6bb1893b43b5453627fd685f3a79e25598787da69e7518d',
    written: '8 November 2026',
  },
  {
    slug: 'population-b-method',
    title: 'Population B method record (software companies)',
    file: 'population-b-method.released.md',
    blurb: 'The named public list and its capture date, the reproduction rule, the alternatives rejected, the four exclusions, and the known biases of the software population.',
    verbatim: false,
    originalSha256: '4993de32db6b59238f20515e578c7e15ba5861649bda9acf2e7931227ea19401',
    written: '9 November 2026',
  },
]

export function docBySlug(slug: string): StudyDoc | undefined {
  return DOCS.find((d) => d.slug === slug)
}

export function docPublicPath(doc: StudyDoc): string {
  return `${STUDY_PUBLIC_DIR}/${doc.file}`
}

export function readDoc(doc: StudyDoc): { text: string; sha256: string; bytes: number } {
  const buf = readFileSync(join(process.cwd(), 'public', STUDY_PUBLIC_DIR, doc.file))
  return { text: buf.toString('utf8'), sha256: createHash('sha256').update(buf).digest('hex'), bytes: buf.length }
}
