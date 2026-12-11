import Link from 'next/link'
import type { ReactNode } from 'react'

const playfair = { fontFamily: 'var(--font-playfair, "Playfair Display", serif)' }

/** Page chrome for the study pages: the same nav and footer as the other public pages. */
export default function StudyShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FDFAF6] text-[#1C1917]">
      <nav className="sticky top-0 z-50 bg-[#FDFAF6]/95 backdrop-blur border-b border-[#E7E0D6]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/">
            <span style={{ ...playfair, fontSize: '22px', fontWeight: 900, color: '#B87333', letterSpacing: '-0.01em' }}>
              byline<span style={{ color: '#1C1917' }}>.</span>
            </span>
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/geo-analyzer" className="text-[#57534E] hover:text-[#1C1917] transition-colors">GEO Analyzer</Link>
            <Link href="/pricing" className="text-[#57534E] hover:text-[#1C1917] transition-colors">Pricing</Link>
          </div>
        </div>
      </nav>
      {children}
      <footer className="border-t border-[#E7E0D6] px-6 py-10">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#57534E]">
          <span>© {new Date().getFullYear()} Byline</span>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacy" className="hover:text-[#1C1917] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#1C1917] transition-colors">Terms</Link>
            <Link href="/pricing" className="hover:text-[#1C1917] transition-colors">Pricing</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
