import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GOOGLE_COLORS_ORDERED, PROFILE } from '../data/portfolioData'

interface NavbarProps {
  activeSection: string
  onNavigate: (sectionId: string) => void
  onOpenConnect: () => void
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'faq', label: 'FAQ' },
]

export function Navbar({
  activeSection,
  onNavigate,
  onOpenConnect,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (id: string) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto flex w-full max-w-3xl items-center justify-between rounded-full border px-3 py-2 sm:px-4 sm:py-2.5 transition-all duration-300 ${
          scrolled
            ? 'border-[#0D0E12]/12 bg-white/88 shadow-[0_14px_38px_-14px_rgba(13,14,18,0.22)] backdrop-blur-xl'
            : 'border-[#0D0E12]/10 bg-white/76 shadow-[0_8px_24px_-12px_rgba(13,14,18,0.12)] backdrop-blur-lg'
        }`}
      >
        {/* Left: RITIK.AI Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          data-cursor="HOME"
          className="group flex items-center gap-2.5 rounded-full py-1 pl-1.5 pr-3 transition-colors hover:bg-[#0D0E12]/[0.04]"
        >
          <span className="grid grid-cols-2 gap-[3px] rounded-lg bg-[#0D0E12] p-1.5 shadow-sm transition-transform duration-300 group-hover:rotate-90">
            {GOOGLE_COLORS_ORDERED.map((hex) => (
              <span
                key={hex}
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
          <span className="font-display text-sm sm:text-[15px] font-bold tracking-[-0.02em] text-[#0D0E12]">
            {PROFILE.brandMark}
          </span>
        </button>

        {/* Center: Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.id
            const dotColor = GOOGLE_COLORS_ORDERED[idx % GOOGLE_COLORS_ORDERED.length]
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                data-cursor="OPEN"
                className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-all ${
                  isActive
                    ? 'bg-[#0D0E12] text-white shadow-sm'
                    : 'text-[#0D0E12]/72 hover:bg-[#0D0E12]/[0.05] hover:text-[#0D0E12]'
                }`}
              >
                {isActive && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: dotColor }}
                  />
                )}
                {link.label}
              </button>
            )
          })}
        </div>

        {/* Right: Google 4-Color Gradient Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenConnect}
            data-cursor="CONNECT"
            className="group relative inline-flex items-center gap-1.5 rounded-full p-[1.5px] g-gradient-bg shadow-[0_6px_18px_-6px_rgba(66,133,244,0.55)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0E12] px-3.5 py-1.5 sm:px-4 text-xs sm:text-[13px] font-semibold text-white transition-colors group-hover:bg-[#0D0E12]/90">
              <span>Hire / Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FBBC05] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[#0D0E12]/12 bg-white text-[#0D0E12]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill Card */}
      {mobileOpen && (
        <div className="pointer-events-auto mt-2.5 w-full max-w-sm rounded-3xl border border-[#0D0E12]/12 bg-white/95 p-3 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0D0E12] text-white'
                      : 'text-[#0D0E12] hover:bg-[#0D0E12]/5'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: GOOGLE_COLORS_ORDERED[idx % 4] }}
                  />
                </button>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
