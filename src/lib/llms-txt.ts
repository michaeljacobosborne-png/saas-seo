import { PRODUCT_SUMMARY } from '@/lib/structured-data'

/**
 * /llms.txt (llmstxt.org format): a plain-text map of the site for language models.
 * The summary says what the homepage SoftwareApplication JSON-LD says, so a model
 * reading either gets the same product. Only posts written for the current product
 * are listed: the older SEO-writing posts are left out on purpose.
 */
const BASE = 'https://app.bylineseo.com'

type Link = { title: string; path: string; note: string }

const PAGES: Link[] = [
  { title: 'Byline', path: '/', note: 'What Byline checks, how the two scores work, and what it does not measure.' },
  { title: 'GEO analyzer', path: '/geo-analyzer', note: 'Free check: how each AI crawler is served a page, and what stands in the way of it being retrieved or cited.' },
  { title: 'AO analyzer', path: '/ao-analyzer', note: 'Free check: how a page is structured for answer extraction (direct answers, question headings, scannable structure).' },
  { title: 'Content map', path: '/audit', note: 'Free tool: groups the pages in a sitemap by topic and suggests adjacent topics to research.' },
  { title: 'Pricing', path: '/pricing', note: 'Plans sized by the number of pages monitored, with daily crawler access checks and change alerts.' },
  { title: 'About', path: '/about', note: 'Who builds Byline, why, and where to check the work.' },
]

const STUDY: Link[] = [
  { title: 'AI search readiness study 2026', path: '/study/ai-search-readiness-2026', note: 'Selection rule, method records and the anonymised data pack for a study of 148 homepages.' },
]

export const LLMS_BLOG_SLUGS = [
  ['ai-search-readiness-study-access-solved-quotability-not', 'AI search readiness study: 148 homepages audited, results'],
  ['how-we-chose-the-sites-in-our-ai-search-readiness-study', 'AI search readiness study method: how the sites were chosen'],
  ['ai-search-cited-invented-concept-page-scores', 'Study: AI search cited a made-up concept. What page scores say'],
  ['which-ai-crawlers-your-site-actually-serves', 'Which AI crawlers does your site actually serve? How to check'],
  ['google-ai-features-guide-retrievable-citable-teardown', "Google's AI features guide, read against Retrievable and Citable"],
  ['one-ai-visibility-score-cannot-be-true', 'Why a single AI visibility score cannot be true'],
  ['we-found-our-own-ai-search-scoring-engine-was-wrong', 'We found our own AI search scoring engine was wrong'],
] as const

const line = (l: Link) => `- [${l.title}](${BASE}${l.path === '/' ? '' : l.path}): ${l.note}`

export const LLMS_TXT = [
  '# Byline',
  '',
  `> ${PRODUCT_SUMMARY} It then scores the page for Retrievable (can an engine reach it, parse it and lift a passage, out of 100) and Citable (does a lifted passage point back to you, in bands), showing the evidence for every finding. Paid plans monitor chosen pages, check crawler access daily, email when it changes, and keep each score with the engine version that produced it. Byline does not measure AI visibility and does not predict rankings.`,
  '',
  '## Product',
  '',
  ...PAGES.map(line),
  '',
  '## Research',
  '',
  ...STUDY.map(line),
  '',
  '## Blog',
  '',
  ...LLMS_BLOG_SLUGS.map(([slug, title]) => `- [${title}](${BASE}/blog/${slug})`),
  '',
].join('\n')
