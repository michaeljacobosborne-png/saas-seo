import { NextResponse } from 'next/server'
import { PACK_FILES } from '@/data/study-pack/files.generated'
import { verifyPackToken } from '@/lib/study-pack-token'

/**
 * The gated half of the study data. A file is served only with a valid grant, which
 * is handed out by the email capture on the study page. The selection rule and both
 * method records are NOT served from here: they are public static files.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const file = searchParams.get('file') ?? ''
  if (!verifyPackToken(searchParams.get('t'))) {
    return NextResponse.json({ error: 'This download link is not valid or has expired. Request the data pack again from the study page.' }, { status: 403 })
  }
  // Own-property lookup only: the name is user input.
  const entry = Object.prototype.hasOwnProperty.call(PACK_FILES, file) ? PACK_FILES[file] : null
  if (!entry) return NextResponse.json({ error: 'No such file.' }, { status: 404 })
  return new NextResponse(entry.body, {
    status: 200,
    headers: {
      'Content-Type': entry.mime,
      'Content-Disposition': `attachment; filename="byline-study-${file}"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  })
}
