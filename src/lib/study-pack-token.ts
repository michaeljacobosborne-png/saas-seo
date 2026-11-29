import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * Download grant for the gated study data pack. Someone who leaves an email gets a
 * token that opens the pack's files for a week. Stateless and signed, so there is no
 * table to keep; the key is derived from the service key, so rotating that key
 * invalidates outstanding grants and nothing else.
 *
 * The pack holds no site names and nothing that can be matched to one (see the
 * pack's README), so a leaked link exposes nothing the email gate was protecting
 * except the lead.
 */
export const PACK_TTL_MS = 7 * 24 * 60 * 60 * 1000

function key(): Buffer {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!secret) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set')
  return createHmac('sha256', 'byline-study-pack').update(secret).digest()
}

const b64 = (b: Buffer | string) => Buffer.from(b).toString('base64url')

export function signPackToken(now = Date.now()): string {
  const body = b64(JSON.stringify({ p: 'study-pack', x: now + PACK_TTL_MS }))
  return `${body}.${b64(createHmac('sha256', key()).update(body).digest())}`
}

export function verifyPackToken(token: unknown, now = Date.now()): boolean {
  if (typeof token !== 'string') return false
  const [body, sig] = token.split('.')
  if (!body || !sig) return false
  const expected = createHmac('sha256', key()).update(body).digest()
  let given: Buffer
  try { given = Buffer.from(sig, 'base64url') } catch { return false }
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return false
  try {
    const t = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as { p?: string; x?: number }
    return t.p === 'study-pack' && typeof t.x === 'number' && t.x >= now
  } catch {
    return false
  }
}
