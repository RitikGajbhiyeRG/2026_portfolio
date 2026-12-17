import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { HelpCircle, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import { FAQ_ITEMS, GOOGLE_PALETTE, type FaqItem } from '../data/portfolioData'

interface FaqAccordionRowProps {
  item: FaqItem
  index: number
  isOpen: boolean
  onToggle: () => void
}

function FaqAccordionRow({
  item,
  index,
  isOpen,
  onToggle,
}: FaqAccordionRowProps) {
  const rowRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)

  const palette = GOOGLE_PALETTE[item.colorKey]
  const readableAccent = item.colorKey === 'yellow' ? '#9A6700' : palette.hex

  useGSAP(
    () => {
      const content = contentRef.current
      const icon = iconRef.current
      if (!content) return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const duration = prefersReduced ? 0.01 : 0.36

      if (isOpen) {
        gsap.to(content, {
          height: 'auto',
          opacity: 1,
          duration,
          ease: 'power3.out',
        })
      } else {
        gsap.to(content, {
          height: 0,
          opacity: 0,
          duration: duration * 0.82,
          ease: 'power2.inOut',
        })
      }

      if (icon) {
        gsap.to(icon, {
          rotation: isOpen ? 45 : 0,
          duration: duration * 0.85,
          ease: 'power2.out',
        })
      }
    },
    { scope: rowRef, dependencies: [isOpen] },
  )

  return (
    <div
      ref={rowRef}
      className={`studio-card overflow-hidden rounded-[1.5rem] transition-colors ${
        isOpen ? 'border-[#0D0E12]/25' : ''
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${item.id}`}
        data-cursor={isOpen ? 'CLOSE' : 'OPEN'}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-7 sm:py-6 text-left"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white"
              style={{ backgroundColor: palette.hex }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] uppercase sm:hidden"
              style={{ backgroundColor: palette.softBg, color: readableAccent }}
            >
              {item.tag}
            </span>
          </div>
          <span className="font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-[#0D0E12]">
            {item.question}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span
            className="hidden sm:inline-flex rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
            style={{ backgroundColor: palette.softBg, color: readableAccent }}
          >
            {item.tag}
          </span>
          <span
            ref={iconRef}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0D0E12]/12 bg-[#F8F9FA] text-[#0D0E12]"
          >
            <Plus className="h-4 w-4" />
          </span>
        </div>
      </button>

      <div
        id={`faq-panel-${item.id}`}
        ref={contentRef}
        style={{ height: 0, opacity: 0 }}
        className="overflow-hidden"
      >
        <div className="border-t border-[#0D0E12]/8 px-5 pb-6 pt-4 sm:px-7 sm:pl-[4.5rem]">
          <p className="max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#0D0E12]/74">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  )
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  return (
    <section
      id="faq"
      className="relative border-t border-[#0D0E12]/10 bg-[#F8F9FA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center pb-12 sm:pb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0D0E12]/12 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#0D0E12]/70 uppercase shadow-xs">
            <HelpCircle className="h-3.5 w-3.5 text-[#EA4335]" />
            <span>04 // RECRUITER BRIEFING</span>
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.04em] leading-[0.96] text-[#0D0E12]">
            Frequently Asked{' '}
            <span className="g-gradient-text font-syne font-extrabold">
              Questions
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#0D0E12]/66 leading-relaxed">
            Direct answers on RAG scale, local LLM architectures, tech stack fluency, and
            internship / engineering availability.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => (
            <FaqAccordionRow
              key={item.id}
              item={item}
              index={idx}
              isOpen={openId === item.id}
              onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
