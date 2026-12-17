import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Zap } from 'lucide-react'
import { useRef } from 'react'
import {
  FLAGSHIP_PROJECTS,
  GOOGLE_COLORS_ORDERED,
  MANIFESTO_PILLARS,
  type ProjectItem,
} from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

interface ManifestoBannerProps {
  onOpenProject: (project: ProjectItem) => void
}

const LINE_ONE_TOKENS = [
  { text: 'BUILD IT,', color: '#4285F4' },
  { text: 'DEPLOY IT', color: '#FFFFFF' },
  { text: '//', color: '#EA4335' },
  { text: 'TRAIN IT,', color: '#FBBC05' },
  { text: 'SCALE IT', color: '#34A853' },
  { text: '//', color: '#4285F4' },
]

const LINE_TWO_TOKENS = [
  { text: 'TRAIN IT,', color: '#34A853' },
  { text: 'SCALE IT', color: '#FFFFFF' },
  { text: '//', color: '#FBBC05' },
  { text: 'BUILD IT,', color: '#EA4335' },
  { text: 'DEPLOY IT', color: '#4285F4' },
  { text: '//', color: '#34A853' },
]

export function ManifestoBanner({ onOpenProject }: ManifestoBannerProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackOneRef = useRef<HTMLDivElement>(null)
  const trackTwoRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) return

      if (trackOneRef.current) {
        gsap.fromTo(
          trackOneRef.current,
          { xPercent: -4 },
          {
            xPercent: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          },
        )
      }

      if (trackTwoRef.current) {
        gsap.fromTo(
          trackTwoRef.current,
          { xPercent: -26 },
          {
            xPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          },
        )
      }

      gsap.from('.manifesto-card', {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.manifesto-grid',
          start: 'top 82%',
          once: true,
        },
      })
    },
    { scope: sectionRef },
  )

  const handleOpenById = (projectId: string) => {
    const found = FLAGSHIP_PROJECTS.find((p) => p.id === projectId)
    if (found) onOpenProject(found)
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering Manifesto"
      className="relative overflow-hidden bg-[#0D0E12] py-24 sm:py-32 text-white"
    >
      {/* Subtle architectural dark grid + Google 4-color studio glows */}
      <div className="pointer-events-none absolute inset-0 obsidian-grid-bg opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full opacity-[0.16] blur-[120px]"
        style={{ backgroundColor: '#4285F4' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/5 h-96 w-96 rounded-full opacity-[0.14] blur-[120px]"
        style={{ backgroundColor: '#34A853' }}
      />

      {/* Top 4-Color Spectrum Hairline */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 flex h-[3px]">
        {GOOGLE_COLORS_ORDERED.map((hex) => (
          <div key={hex} className="flex-1" style={{ backgroundColor: hex }} />
        ))}
      </div>

      {/* Manifesto Display Header */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-white/80 uppercase backdrop-blur-md">
              <Zap className="h-3.5 w-3.5 text-[#FBBC05]" />
              <span>02 // ENGINEERING MANIFESTO</span>
            </div>
            <h2 className="mt-5 font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold uppercase tracking-[-0.045em] leading-[0.92]">
              WHERE{' '}
              <span className="text-[#4285F4]">RAW</span>{' '}
              <span className="text-[#EA4335]">DATA</span>
              <br />
              MEETS{' '}
              <span className="g-gradient-text font-syne font-extrabold">
                INTELLIGENCE
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-white/68">
            Not toy notebooks — resilient, end-to-end AI engineering built for document
            scale, air-gapped local privacy, multimodal comprehension, and measurable ML
            precision.
          </p>
        </div>
      </div>

      {/* Kinetic Dual-Line Counter-Scrolling Marquee */}
      <div className="relative z-10 my-14 sm:my-18 space-y-3 border-y border-white/10 bg-white/[0.025] py-6 select-none overflow-hidden">
        {/* Line 1: Scrolls Left on Scroll */}
        <div
          ref={trackOneRef}
          className="flex w-max items-center gap-6 will-change-transform"
        >
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center gap-6">
              {LINE_ONE_TOKENS.map((tok, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.03em] whitespace-nowrap"
                  style={{ color: tok.color }}
                >
                  {tok.text}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Line 2: Scrolls Right on Scroll */}
        <div
          ref={trackTwoRef}
          className="flex w-max items-center gap-6 will-change-transform opacity-85"
        >
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center gap-6">
              {LINE_TWO_TOKENS.map((tok, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="font-syne text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.02em] whitespace-nowrap"
                  style={{
                    color: tok.color === '#FFFFFF' ? 'transparent' : tok.color,
                    WebkitTextStroke:
                      tok.color === '#FFFFFF' ? '1.25px rgba(255,255,255,0.65)' : undefined,
                  }}
                >
                  {tok.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Architectural Pillar Cards (Clickable into Project Case Studies) */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="manifesto-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MANIFESTO_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => handleOpenById(pillar.projectId)}
              data-cursor="INSPECT"
              className="manifesto-card group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-6 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-white/28 hover:bg-white/[0.075]"
            >
              {/* Top Accent Hairline */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: pillar.accentHex }}
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase"
                    style={{ color: pillar.accentHex }}
                  >
                    {pillar.tag}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-transform duration-300 group-hover:rotate-12 group-hover:bg-white group-hover:text-[#0D0E12]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-white/65">
                  {pillar.description}
                </p>
              </div>

              {/* Pure-code Sparkline Bar Chart & Key Metric */}
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="flex items-end gap-1.5 h-10 mb-3">
                  {pillar.bars.map((val, idx) => (
                    <span
                      key={idx}
                      className="flex-1 rounded-t-sm transition-all duration-300 group-hover:opacity-100"
                      style={{
                        height: `${val}%`,
                        backgroundColor: pillar.accentHex,
                        opacity: 0.35 + (idx / pillar.bars.length) * 0.65,
                      }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white">
                    {pillar.metric}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-white/50 uppercase group-hover:text-white transition-colors">
                    Inspect -&gt;
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
