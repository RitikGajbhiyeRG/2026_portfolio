import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<SVGSVGElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLDivElement>(null)

  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [cursorLabel, setCursorLabel] = useState<string | null>(null)
  const [isPressed, setIsPressed] = useState(false)

  // Guard: disable on coarse pointers (touch) and reduced-motion preferences
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const evaluate = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches
      setEnabled(shouldEnable)
      if (shouldEnable) {
        document.body.classList.add('has-custom-cursor')
      } else {
        document.body.classList.remove('has-custom-cursor')
      }
    }

    evaluate()
    finePointer.addEventListener('change', evaluate)
    reducedMotion.addEventListener('change', evaluate)

    return () => {
      finePointer.removeEventListener('change', evaluate)
      reducedMotion.removeEventListener('change', evaluate)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [])

  useGSAP(
    () => {
      if (!enabled || !cursorRef.current) return

      const el = cursorRef.current
      const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' })

      // Continuous subtle 4-arc spin
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 7.5,
          repeat: -1,
          ease: 'none',
        })
      }

      const handleMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        setVisible(true)
        xTo(e.clientX)
        yTo(e.clientY)

        const target = e.target as HTMLElement | null
        const labeledHost = target?.closest<HTMLElement>('[data-cursor]')
        if (labeledHost) {
          setCursorLabel(labeledHost.dataset.cursor || null)
        } else if (target?.closest('a, button, [role="button"]')) {
          setCursorLabel('VIEW')
        } else {
          setCursorLabel(null)
        }
      }

      const handleLeave = () => setVisible(false)
      const handleEnter = () => setVisible(true)
      const handleDown = () => setIsPressed(true)
      const handleUp = () => setIsPressed(false)

      window.addEventListener('pointermove', handleMove, { passive: true })
      document.addEventListener('mouseleave', handleLeave)
      document.addEventListener('mouseenter', handleEnter)
      window.addEventListener('pointerdown', handleDown)
      window.addEventListener('pointerup', handleUp)

      return () => {
        window.removeEventListener('pointermove', handleMove)
        document.removeEventListener('mouseleave', handleLeave)
        document.removeEventListener('mouseenter', handleEnter)
        window.removeEventListener('pointerdown', handleDown)
        window.removeEventListener('pointerup', handleUp)
      }
    },
    { dependencies: [enabled] },
  )

  useGSAP(
    () => {
      if (!enabled) return
      const isPill = Boolean(cursorLabel)

      if (ringRef.current) {
        gsap.to(ringRef.current, {
          scale: isPill ? 0.35 : isPressed ? 0.82 : 1,
          opacity: isPill ? 0 : 1,
          duration: 0.24,
          ease: 'power2.out',
        })
      }

      if (dotRef.current) {
        gsap.to(dotRef.current, {
          scale: isPill ? 0 : isPressed ? 1.5 : 1,
          opacity: isPill ? 0 : 1,
          duration: 0.2,
          ease: 'power2.out',
        })
      }

      if (pillRef.current) {
        gsap.to(pillRef.current, {
          scale: isPill ? (isPressed ? 0.92 : 1) : 0.65,
          opacity: isPill ? 1 : 0,
          duration: 0.24,
          ease: 'back.out(1.7)',
        })
      }
    },
    { dependencies: [enabled, cursorLabel, isPressed] },
  )

  if (!enabled) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s ease' }}
    >
      {/* Segmented Google 4-Arc Spinning Reticle */}
      <svg
        ref={ringRef}
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        className="block drop-shadow-[0_2px_6px_rgba(13,14,18,0.18)]"
      >
        <circle
          cx="22"
          cy="22"
          r="17.5"
          stroke="#4285F4"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="21 89"
          strokeDashoffset="0"
        />
        <circle
          cx="22"
          cy="22"
          r="17.5"
          stroke="#EA4335"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="21 89"
          strokeDashoffset="-27.5"
        />
        <circle
          cx="22"
          cy="22"
          r="17.5"
          stroke="#FBBC05"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="21 89"
          strokeDashoffset="-55"
        />
        <circle
          cx="22"
          cy="22"
          r="17.5"
          stroke="#34A853"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="21 89"
          strokeDashoffset="-82.5"
        />
      </svg>

      {/* Crisp Center Reticle Dot */}
      <div
        ref={dotRef}
        className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0D0E12] ring-2 ring-white/90"
      />

      {/* Magnetic Pill Label on Hover */}
      <div
        ref={pillRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 scale-75"
      >
        <div className="rounded-full p-[1.5px] g-gradient-bg shadow-[0_10px_28px_rgba(13,14,18,0.28)]">
          <div className="flex items-center gap-1.5 rounded-full bg-[#0D0E12]/95 px-3.5 py-1.5 backdrop-blur-md">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-white whitespace-nowrap">
              [{cursorLabel ?? 'VIEW'}]
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
