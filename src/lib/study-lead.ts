import { NextResponse, after } from 'next/server'
import { ghlUpsertContact, ghlAddToWorkflow } from '@/lib/ghl'
import { sendRedditCapiEvent } from '@/lib/reddit-capi'
import { sendEmail } from '@/lib/email'
import { consumeRun, identityFor } from '@/lib/geo-audit/rate-limit'
import { PACK_FILES } from '@/data/study-pack/files.generated'
import { signPackToken } from '@/lib/study-pack-token'
import { resetOrigin } from '@/lib/password-reset'

/**
 * The email capture for the study's data pack. It is the same capture as the free
 * tools (POST /api/audit/lead, a `source`, a contact tagged in the CRM, the Reddit
 * Lead event), with a study-specific outcome: the lead is handed the download links
 * at once and is not sent the audit welcome email or put into the audit nurture
 * sequence, because they asked for data, not a page score.
 *
 * Limited per address and per caller so the form cannot be used to send mail to
 * someone else's inbox in bulk.
 */
export const STUDY_SOURCE = 'study_data'
export const STUDY_PAGE = '/study/ai-search-readiness-2026'

export const STUDY_FILES: { file: string; label: string }[] = [
  { file: 'README.md', label: 'README: what is in the pack, how it was anonymised, and the limits' },
  { file: 'study-tables.md', label: 'Data tables: every aggregate behind the article' },
  { file: 'rows-anonymised.csv', label: 'Rows, anonymised: 148 rows, three fields' },
  { file: 'exclusions-anonymised.csv', label: 'Exclusion log, anonymised' },
]

export function studyDownloads(origin: string, token: string) {
  return STUDY_FILES.filter((f) => f.file in PACK_FILES).map((f) => ({
    file: f.file,
    label: f.label,
    url: `${origin}/api/study/pack?file=${encodeURIComponent(f.file)}&t=${encodeURIComponent(token)}`,
  }))
}

export async function handleStudyLead(request: Request, email: string, body: { conversionId?: string }): Promise<Response> {
  const origin = resetOrigin(request.headers.get('host'))
  const [perAddress, perCaller] = await Promise.all([
    consumeRun(email.toLowerCase(), { tool: 'study-lead-email', limit: 5 }),
    consumeRun(identityFor(request.headers), { tool: 'study-lead-ip', limit: 20 }),
  ])
  if (!perAddress.allowed || !perCaller.allowed) {
    return NextResponse.json({ error: 'Too many requests for the data pack today. Try again tomorrow.' }, { status: 429 })
  }

  const downloads = studyDownloads(origin, signPackToken())

  after(async () => {
    const contactId = await ghlUpsertContact({ email, tags: ['study_lead', 'byline_lead', `source_${STUDY_SOURCE}`] })
    if (contactId) {
      const workflowId = process.env.GHL_WORKFLOW_STUDY_ID
      if (workflowId) await ghlAddToWorkflow(contactId, workflowId)
    }
    await sendRedditCapiEvent({
      trackingType: 'Lead',
      email,
      ipAddress: request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? request.headers.get('x-real-ip') ?? undefined,
      userAgent: request.headers.get('user-agent') ?? undefined,
      conversionId: body.conversionId,
    })
    const lines = downloads.map((d) => `${d.label}\n${d.url}`)
    await sendEmail({
      to: email,
      subject: 'The Byline AI search readiness study: data pack',
      text: [
        'Hello,',
        '',
        'Here is the data pack for the study of 148 homepages. The links work for seven days.',
        '',
        ...lines.flatMap((l) => [l, '']),
        `The selection rule and both method records are public, with no email needed: ${origin}${STUDY_PAGE}`,
        '',
        'No site is named in the pack, and none can be recovered from it. The README says how that was checked.',
        '',
        'Byline',
        'bylineseo.com',
      ].join('\n'),
    })
  })

  return NextResponse.json({ ok: true, downloads })
}
