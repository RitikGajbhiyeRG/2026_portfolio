import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { GOOGLE_COLORS_ORDERED, PROFILE } from '../data/portfolioData'

interface FooterProps {
  onCopyEmail: () => void
  emailCopied: boolean
  onScrollTop: () => void
}

const CURRENT_YEAR = new Date().getFullYear()

const DISPLAY_LETTERS = [
  { char: 'R', color: '#4285F4' },
  { char: 'I', color: '#EA4335' },
  { char: 'T', color: '#FBBC05' },
  { char: 'I', color: '#4285F4' },
  { char: 'K', color: '#34A853' },
]

export function Footer({ onCopyEmail, emailCopied, onScrollTop }: FooterProps) {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0D0E12] pt-20 sm:pt-24 pb-8 text-white"
    >
      {/* Subtle architectural dark grid + studio radial ambient glow */}
      <div className="pointer-events-none absolute inset-0 obsidian-grid-bg opacity-65" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-80 w-[560px] -translate-x-1/2 rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background:
            'linear-gradient(90deg, #4285F4, #EA4335, #FBBC05, #34A853)',
        }}
      />

      {/* Top 4-Color Google Gradient Spectrum Bar */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-1.5 g-gradient-bar" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Top Action & Contact Bento Row */}
        <div className="grid grid-cols-1 gap-8 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-[#34A853]" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34A853]" />
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] text-white/85 uppercase">
                READY TO BUILD HIGH-IMPACT AI SYSTEMS
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.02]">
              Let&apos;s engineer something{' '}
              <span className="g-gradient-text font-syne font-extrabold">
                intelligent.
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-sm sm:text-base text-white/62 leading-relaxed">
              {PROFILE.fullName} — {PROFILE.education.degree} (
              {PROFILE.education.graduationYear}), {PROFILE.education.institution}.
            </p>

            {/* Primary One-Click Copy Email + Mailto Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onCopyEmail}
                data-cursor="COPY"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#0D0E12] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-[#34A853]" />
                    <span className="text-[#34A853]">
                      Copied {PROFILE.contact.email}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#4285F4]" />
                    <span>Copy Email</span>
                    <span className="hidden sm:inline font-mono text-xs font-medium text-[#0D0E12]/55">
                      ({PROFILE.contact.email})
                    </span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.contact.email}`}
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.11]"
              >
                <Mail className="h-4 w-4 text-[#FBBC05]" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Direct Contact Specification Tiles */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={PROFILE.contact.phoneHref}
              data-cursor="OPEN"
              className="group rounded-2xl border border-white/12 bg-white/[0.04] p-4 transition-all hover:border-[#34A853]/60 hover:bg-white/[0.08]"
            >
              <div className="flex items-center justify-between">
                <Phone className="h-4 w-4 text-[#34A853]" />
                <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <span className="mt-3 block font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                PHONE
              </span>
              <span className="mt-1 block font-mono text-xs sm:text-[13px] font-semibold text-white">
                {PROFILE.contact.phone}
              </span>
            </a>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="group rounded-2xl border border-white/12 bg-white/[0.04] p-4 transition-all hover:border-[#4285F4]/60 hover:bg-white/[0.08]"
            >
              <div className="flex items-center justify-between">
                <svg
                  className="h-4 w-4 text-[#4285F4]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <span className="mt-3 block font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                LINKEDIN
              </span>
              <span className="mt-1 block font-mono text-xs sm:text-[13px] font-semibold text-white">
                linkedin.com
              </span>
            </a>

            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between">
                <MapPin className="h-4 w-4 text-[#EA4335]" />
                <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
              </div>
              <span className="mt-3 block font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                LOCATION
              </span>
              <span className="mt-1 block font-mono text-xs sm:text-[13px] font-semibold text-white">
                Nagpur, Maharashtra
              </span>
            </div>
          </div>
        </div>

        {/* 4-Color Google Gradient Bar Divider */}
        <div className="h-1.5 w-full rounded-full g-gradient-bar-smooth shadow-[0_0_24px_rgba(66,133,244,0.35)]" />

        {/* Massive Edge-to-Edge Oversized Display Wordmark: RITIK */}
        <div className="py-6 sm:py-10 select-none overflow-hidden">
          <div
            aria-label="RITIK"
            className="flex w-full items-center justify-between font-syne font-extrabold uppercase leading-[0.82] tracking-[-0.05em]"
            style={{ fontSize: 'clamp(5.2rem, 24.5vw, 23rem)' }}
          >
            {DISPLAY_LETTERS.map((item, idx) => (
              <span
                key={idx}
                className="inline-block text-white/95 transition-all duration-300 hover:-translate-y-3"
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = item.color
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = ''
                }}
              >
                {item.char}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Technical Colophon & Back-to-Top */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {GOOGLE_COLORS_ORDERED.map((hex) => (
                <span
                  key={hex}
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] tracking-[0.12em] text-white/55">
              © {CURRENT_YEAR} {PROFILE.fullName.toUpperCase()} · ALL RIGHTS RESERVED
            </span>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            data-cursor="TOP"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-white/85 uppercase transition-colors hover:bg-white hover:text-[#0D0E12]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
