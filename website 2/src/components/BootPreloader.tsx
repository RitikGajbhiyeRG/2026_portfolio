import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import { GOOGLE_COLORS_ORDERED } from '../data/portfolioData'

interface BootPreloaderProps {
  onComplete: () => void
}

const TELEMETRY_PHASES = [
  'INIT NEURAL CORE',
  'INDEXING 300,000+ VECTORS',
  'LINKING LOCAL LLAMA 3.2',
  'MOUNTING STUDIO STAGE',
]

export function BootPreloader({ onComplete }: BootPreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const barFillRef = useRef<HTMLDivElement>(null)
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [isDone, setIsDone] = useState(false)

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReduced) {
        if (counterRef.current) counterRef.current.textContent = '100'
        gsap.to(container, {
          opacity: 0,
          duration: 0.3,
          delay: 0.15,
          ease: 'power2.out',
          onComplete: () => {
            setIsDone(true)
            onComplete()
          },
        })
        return
      }

      const progressObj = { value: 0 }
      const dots = container.querySelectorAll('.boot-dot')
      const orbitRing = container.querySelector('.boot-orbit-ring')
      const barShell = container.querySelector('.boot-bar-shell')
      const dotCluster = container.querySelector('.boot-dot-cluster')

      const tl = gsap.timeline({
        onComplete: () => {
          setIsDone(true)
          onComplete()
        },
      })

      // Subtle continuous ring rotation during boot
      if (orbitRing) {
        gsap.to(orbitRing, {
          rotation: 360,
          duration: 2.2,
          repeat: -1,
          ease: 'none',
        })
      }

      // Phase 1: Google 4-dot harmonic wave bounce
      tl.fromTo(
        dots,
        { y: 18, scale: 0.5, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: 'back.out(2)',
        },
      )
        .to(dots, {
          y: -16,
          duration: 0.28,
          stagger: { each: 0.075, repeat: 1, yoyo: true },
          ease: 'sine.inOut',
        })
        // Phase 2: Dots compress & morph cleanly into the 4-color progress bar
        .to(
          dots,
          {
            scaleX: 2.3,
            scaleY: 0.36,
            borderRadius: '999px',
            duration: 0.32,
            ease: 'power3.inOut',
          },
          '-=0.12',
        )
        .to(
          dotCluster,
          {
            opacity: 0,
            scaleX: 1.35,
            duration: 0.22,
            ease: 'power2.in',
          },
          'merge',
        )
        .fromTo(
          barShell,
          { opacity: 0, scaleX: 0.65 },
          { opacity: 1, scaleX: 1, duration: 0.28, ease: 'power3.out' },
          'merge+=0.05',
        )
        // Progress counter 000 -> 100 synchronized with 4-color bar expansion
        .to(
          progressObj,
          {
            value: 100,
            duration: 1.05,
            ease: 'power2.inOut',
            onUpdate: () => {
              const current = Math.round(progressObj.value)
              if (counterRef.current) {
                counterRef.current.textContent = String(current).padStart(3, '0')
              }
              if (barFillRef.current) {
                barFillRef.current.style.transform = `scaleX(${progressObj.value / 100})`
              }
              const nextPhase = Math.min(
                TELEMETRY_PHASES.length - 1,
                Math.floor((current / 100) * TELEMETRY_PHASES.length),
              )
              setPhaseIdx(nextPhase)
            },
          },
          'merge+=0.1',
        )
        // Phase 3: Crisp studio clip-path wipe upward revealing Hero
        .to(container, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.72,
          ease: 'power4.inOut',
          delay: 0.08,
        })
    },
    { scope: containerRef },
  )

  if (isDone) return null

  return (
    <div
      ref={containerRef}
      aria-label="Loading Ritik Gajbhiye portfolio"
      role="status"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0E12] text-white select-none overflow-hidden"
    >
      {/* Subtle architectural background grid & ambient 4-color glow */}
      <div className="pointer-events-none absolute inset-0 obsidian-grid-bg opacity-65" />
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-20 blur-[110px]"
        style={{
          background:
            'conic-gradient(from 0deg, #4285F4, #EA4335, #FBBC05, #34A853, #4285F4)',
        }}
      />

      {/* Top minimal studio identifier */}
      <div className="absolute top-8 left-6 right-6 flex items-center justify-between max-w-6xl mx-auto font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
        <span>RITIK.AI // BOOT SEQUENCE</span>
        <span>NAGPUR • IN // v2026</span>
      </div>

      {/* Centerpiece orbital wave + morphing progress bar */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 w-full max-w-md">
        <div className="relative flex h-24 w-full items-center justify-center">
          {/* Subtle spinning 4-arc orbital ring */}
          <svg
            className="boot-orbit-ring pointer-events-none absolute h-28 w-28 opacity-40"
            viewBox="0 0 120 120"
            fill="none"
          >
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="#4285F4"
              strokeWidth="1.5"
              strokeDasharray="65 262"
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="#EA4335"
              strokeWidth="1.5"
              strokeDasharray="65 262"
              strokeDashoffset="-82"
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="#FBBC05"
              strokeWidth="1.5"
              strokeDasharray="65 262"
              strokeDashoffset="-164"
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="#34A853"
              strokeWidth="1.5"
              strokeDasharray="65 262"
              strokeDashoffset="-246"
              strokeLinecap="round"
            />
          </svg>

          {/* 4 Google Boot Dots */}
          <div className="boot-dot-cluster flex items-center gap-4">
            {GOOGLE_COLORS_ORDERED.map((hex) => (
              <span
                key={hex}
                className="boot-dot block h-4 w-4 rounded-full"
                style={{
                  backgroundColor: hex,
                  boxShadow: `0 0 20px ${hex}88`,
                }}
              />
            ))}
          </div>

          {/* Morphing 4-Color Progress Bar */}
          <div className="boot-bar-shell absolute inset-x-0 mx-auto w-72 sm:w-80 opacity-0">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 p-[1px]">
              <div
                ref={barFillRef}
                className="h-full w-full origin-left rounded-full g-gradient-bar-smooth"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>

        {/* Numeric counter 000 -> 100 */}
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-baseline gap-1 font-display font-bold tracking-tight">
            <span
              ref={counterRef}
              className="font-mono text-5xl sm:text-6xl font-bold tabular-nums text-white"
            >
              000
            </span>
            <span className="font-mono text-sm text-white/40">%</span>
          </div>
          <p className="font-mono text-xs tracking-[0.22em] text-white/65 uppercase">
            {TELEMETRY_PHASES[phaseIdx]}
          </p>
        </div>
      </div>

      {/* Bottom 4-color hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-1 g-gradient-bar" />
    </div>
  )
}
