import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, Check, Copy, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import {
  FLAGSHIP_PROJECTS,
  GOOGLE_COLORS_ORDERED,
  PROFILE,
} from '../data/portfolioData'
import { NeuralArtifact } from './NeuralArtifact'
import { SpatialDotGrid } from './SpatialDotGrid'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  ready: boolean
  activeModelIndex: number
  onSelectModel: (index: number) => void
  onNavigateProjects: () => void
  onCopyEmail: () => void
  emailCopied: boolean
}

export function HeroSection({
  ready,
  activeModelIndex,
  onSelectModel,
  onNavigateProjects,
  onCopyEmail,
  emailCopied,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [spinTrigger, setSpinTrigger] = useState(0)
  const [heroScrollAngle, setHeroScrollAngle] = useState(0)

  const handleSpin = () => setSpinTrigger((prev) => prev + 1)
  const handleSwitch = () => {
    onSelectModel((activeModelIndex + 1) % FLAGSHIP_PROJECTS.length)
  }

  // Hero Entrance Choreography (wrapped in useGSAP)
  useGSAP(
    () => {
      if (!ready) return
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) return

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      })
    },
    { scope: sectionRef, dependencies: [ready] },
  )

  // ScrollTrigger scrubbing the Hero 3D Neural Core rotation & subtle callout parallax
  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) return

      const proxy = { angle: 0 }
      gsap.to(proxy, {
        angle: 220,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
          onUpdate: () => {
            setHeroScrollAngle(proxy.angle)
          },
        },
      })

      gsap.to('.hero-callout-left', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })

      gsap.to('.hero-callout-right', {
        y: -52,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F8F9FA] pt-24 sm:pt-28 pb-10 sm:pb-14"
    >
      {/* Interactive Spatial Dot-Grid Canvas */}
      <SpatialDotGrid />

      {/* Subtle studio top radial washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-80 w-80 rounded-full opacity-[0.14] blur-[100px]"
        style={{ backgroundColor: '#4285F4' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 h-72 w-72 rounded-full opacity-[0.12] blur-[110px]"
        style={{ backgroundColor: '#EA4335' }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-4 sm:px-6 lg:px-10">
        {/* Top Status Telemetry Bar */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0D0E12]/12 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-[#34A853]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34A853]" />
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[#0D0E12] uppercase">
              {PROFILE.availability}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#0D0E12]/10 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-[#0D0E12]/70 uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#FBBC05]" />
            <span>NAGPUR, MH • B.TECH CSE &apos;27</span>
          </div>
        </div>

        {/* Oversized HydroFlow-Scale Full-Width Display Headline */}
        <div className="hero-stagger mt-6 sm:mt-8 text-center">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#0D0E12]/55 uppercase">
              AI &amp; DATA SCIENCE ENGINEER // PORTFOLIO 2026
            </span>
          </div>

          <h1 className="font-display font-bold uppercase tracking-[-0.048em] leading-[0.89] text-[#0D0E12]">
            <span className="block text-[clamp(2.55rem,8.3vw,7.4rem)]">
              {PROFILE.headlineTop}
            </span>
            <span className="block text-[clamp(2.25rem,7.5vw,6.8rem)]">
              ENGINEERING{' '}
              <span className="g-gradient-text font-syne font-extrabold">
                INTELLIGENCE
              </span>
            </span>
          </h1>
        </div>

        {/* Centerpiece Stage: Interactive 3D Neural Core + Flanking HydroFlow Spec Callouts */}
        <div className="relative mt-6 sm:mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Callout Pills (Projects 01 & 02) */}
          <div className="hero-stagger hero-callout-left order-2 lg:order-1 lg:col-span-3 flex flex-col gap-3.5">
            {FLAGSHIP_PROJECTS.slice(0, 2).map((proj, idx) => {
              const isSelected = activeModelIndex === idx
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectModel(idx)}
                  data-cursor="SWITCH"
                  className={`group text-left rounded-2xl border p-4 transition-all duration-300 ${
                    isSelected
                      ? 'border-[#0D0E12] bg-white shadow-[0_14px_34px_-14px_rgba(13,14,18,0.22)] -translate-y-0.5'
                      : 'border-[#0D0E12]/10 bg-white/80 hover:bg-white hover:border-[#0D0E12]/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#0D0E12]/65">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: proj.accentHex }}
                      />
                      {proj.indexLabel}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase"
                      style={{
                        backgroundColor: `${proj.accentHex}18`,
                        color: proj.accentHex,
                      }}
                    >
                      {isSelected ? 'ACTIVE' : 'LOAD'}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-[#0D0E12]">
                    {proj.codename}
                  </p>
                  <p className="mt-0.5 text-xs text-[#0D0E12]/65 leading-relaxed">
                    {proj.metrics[0].value} {proj.metrics[0].subtext} •{' '}
                    {proj.metrics[1].value}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Center 3D Interactive Neural Core */}
          <div className="hero-stagger order-1 lg:order-2 lg:col-span-6 flex flex-col items-center justify-center">
            <NeuralArtifact
              activeModelIndex={activeModelIndex}
              spinTrigger={spinTrigger}
              scrollAngle={heroScrollAngle}
              variant="hero"
              onInteractSpin={handleSpin}
              onSwitchModel={handleSwitch}
              showControls
            />
          </div>

          {/* Right Callout Pills (Projects 03 & 04) */}
          <div className="hero-stagger hero-callout-right order-3 lg:col-span-3 flex flex-col gap-3.5">
            {FLAGSHIP_PROJECTS.slice(2, 4).map((proj, offsetIdx) => {
              const idx = offsetIdx + 2
              const isSelected = activeModelIndex === idx
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectModel(idx)}
                  data-cursor="SWITCH"
                  className={`group text-left rounded-2xl border p-4 transition-all duration-300 ${
                    isSelected
                      ? 'border-[#0D0E12] bg-white shadow-[0_14px_34px_-14px_rgba(13,14,18,0.22)] -translate-y-0.5'
                      : 'border-[#0D0E12]/10 bg-white/80 hover:bg-white hover:border-[#0D0E12]/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#0D0E12]/65">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: proj.accentHex }}
                      />
                      {proj.indexLabel}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase"
                      style={{
                        backgroundColor: `${proj.accentHex}18`,
                        color: proj.colorKey === 'yellow' ? '#9A6700' : proj.accentHex,
                      }}
                    >
                      {isSelected ? 'ACTIVE' : 'LOAD'}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-[#0D0E12]">
                    {proj.codename}
                  </p>
                  <p className="mt-0.5 text-xs text-[#0D0E12]/65 leading-relaxed">
                    {proj.metrics[0].value} {proj.metrics[0].subtext} •{' '}
                    {proj.metrics[1].value}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Bottom Hero Summary & Actions Bar */}
        <div className="hero-stagger mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#0D0E12]/10 pt-6 md:flex-row">
          <p className="max-w-xl text-center text-sm sm:text-[15px] leading-relaxed text-[#0D0E12]/72 md:text-left">
            {PROFILE.tagline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onNavigateProjects}
              data-cursor="INSPECT"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0D0E12] px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              <span>Inspect Flagship Systems</span>
              <ArrowDownRight className="h-4 w-4 text-[#4285F4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onCopyEmail}
              data-cursor="COPY"
              className="inline-flex items-center gap-2 rounded-full border border-[#0D0E12]/15 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#0D0E12] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#34A853]"
            >
              {emailCopied ? (
                <>
                  <Check className="h-4 w-4 text-[#34A853]" />
                  <span className="text-[#34A853]">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#0D0E12]/65" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 4-color architectural hairline */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex h-[3px] w-full">
        {GOOGLE_COLORS_ORDERED.map((hex) => (
          <div key={hex} className="flex-1" style={{ backgroundColor: hex }} />
        ))}
      </div>
    </section>
  )
}
