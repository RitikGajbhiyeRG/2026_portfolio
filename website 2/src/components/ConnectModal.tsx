import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { GOOGLE_COLORS_ORDERED, PROFILE } from '../data/portfolioData'

interface ConnectModalProps {
  open: boolean
  onClose: () => void
  onCopyEmail: () => void
  emailCopied: boolean
}

export function ConnectModal({
  open,
  onClose,
  onCopyEmail,
  emailCopied,
}: ConnectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  useGSAP(
    () => {
      if (!open || !modalRef.current) return
      gsap.fromTo(
        modalRef.current,
        { scale: 0.94, y: 18, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' },
      )
    },
    { dependencies: [open] },
  )

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Connect with Ritik Gautam Gajbhiye"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#0D0E12]/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-[#0D0E12]/12 bg-white shadow-2xl"
      >
        {/* Top 4-Color Google Bar */}
        <div className="h-1.5 w-full g-gradient-bar" />

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#34A853]/12 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#34A853] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#34A853]" />
                DIRECT RECRUITER CHANNEL
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0D0E12]">
                Hire / Connect with Ritik
              </h3>
              <p className="mt-1 text-sm text-[#0D0E12]/65">
                AI &amp; Data Science Engineer · B.Tech CSE &apos;27 · Nagpur, Maharashtra
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close connect dialog"
              data-cursor="CLOSE"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0D0E12]/12 bg-[#F8F9FA] text-[#0D0E12] hover:bg-[#0D0E12] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Direct Action Tiles */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#0D0E12]/12 bg-[#F8F9FA] p-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4285F4]/12 text-[#4285F4]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#0D0E12]/50 uppercase">
                    EMAIL ADDRESS
                  </span>
                  <span className="block truncate font-mono text-xs sm:text-sm font-semibold text-[#0D0E12]">
                    {PROFILE.contact.email}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onCopyEmail}
                data-cursor="COPY"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0D0E12] px-3.5 py-2 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#4285F4]"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#34A853]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={PROFILE.contact.phoneHref}
                data-cursor="OPEN"
                className="group flex items-center justify-between rounded-2xl border border-[#0D0E12]/12 bg-[#F8F9FA] p-4 transition-colors hover:border-[#34A853] hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#34A853]/12 text-[#34A853]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[9px] font-bold tracking-[0.14em] text-[#0D0E12]/50 uppercase">
                      PHONE
                    </span>
                    <span className="block font-mono text-xs font-semibold text-[#0D0E12]">
                      {PROFILE.contact.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#0D0E12]/40 group-hover:text-[#34A853]" />
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="group flex items-center justify-between rounded-2xl border border-[#0D0E12]/12 bg-[#F8F9FA] p-4 transition-colors hover:border-[#4285F4] hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4285F4]/12 text-[#4285F4]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </span>
                  <div>
                    <span className="block font-mono text-[9px] font-bold tracking-[0.14em] text-[#0D0E12]/50 uppercase">
                      LINKEDIN
                    </span>
                    <span className="block font-mono text-xs font-semibold text-[#0D0E12]">
                      View Profile
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#0D0E12]/40 group-hover:text-[#4285F4]" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#0D0E12]/10 pt-4 text-xs text-[#0D0E12]/60">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#EA4335]" />
              Nagpur, Maharashtra, India
            </span>
            <div className="flex items-center gap-1">
              {GOOGLE_COLORS_ORDERED.map((hex) => (
                <span
                  key={hex}
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
