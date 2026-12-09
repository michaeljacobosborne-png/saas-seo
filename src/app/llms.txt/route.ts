import { LLMS_TXT } from '@/lib/llms-txt'

// Built once at deploy: the text only changes when the code does.
export const dynamic = 'force-static'

export function GET() {
  return new Response(LLMS_TXT, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
