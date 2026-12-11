'use client'

import { useState } from 'react'
import { rdt } from '@/lib/reddit-pixel'

interface Download { file: string; label: string; url: string }

/** The same email capture as the free tools, with the study as its source. */
export default function StudyPackForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'error' | 'done'>('idle')
  const [message, setMessage] = useState<string | null>(null)
  const [downloads, setDownloads] = useState<Download[]>([])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || status === 'sending') return
    setStatus('sending')
    setMessage(null)
    try {
      const res = await fetch('/api/audit/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, source: 'study_data' }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; downloads?: Download[]; error?: string }
      if (res.ok && data.ok && data.downloads) {
        rdt('Lead', { source: 'study_data' })
        setDownloads(data.downloads)
        setStatus('done')
      } else {
        setMessage(data.error ?? 'Something went wrong. Try again in a moment.')
        setStatus('error')
      }
    } catch {
      setMessage('Something went wrong. Try again in a moment.')
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="rounded-xl border border-[#E7E0D6] bg-white p-6">
        <p className="font-semibold text-[#1C1917] mb-3">The data pack is ready. The links work for seven days, and we have emailed them to you too.</p>
        <ul className="space-y-2 text-[#57534E]">
          {downloads.map((d) => (
            <li key={d.file}>
              <a href={d.url} className="text-[#B87333] underline" download>{d.file}</a>
              <span className="block text-sm">{d.label}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="rounded-xl border border-[#E7E0D6] bg-white p-6">
      <label htmlFor="study-email" className="block text-sm font-medium text-[#1C1917] mb-2">Email address</label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="study-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 min-w-0 px-4 py-3 rounded-lg border border-[#D9D0C3] bg-[#FDFAF6] text-[#1C1917] focus:outline-none focus:border-[#B87333]"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-6 py-3 rounded-lg bg-[#B87333] text-white text-sm font-semibold hover:bg-[#9A6228] disabled:opacity-50 transition-colors"
        >
          {status === 'sending' ? 'Sending…' : 'Send me the data pack'}
        </button>
      </div>
      {message && <p role="alert" className="mt-3 text-sm text-[#B42318]">{message}</p>}
      <p className="mt-3 text-xs text-[#78716C]">One email with the download links. Nothing else is required to read the selection rule and method records above.</p>
    </form>
  )
}
