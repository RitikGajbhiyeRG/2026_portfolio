import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import {
  FLAGSHIP_PROJECTS,
  GOOGLE_COLORS_ORDERED,
} from '../data/portfolioData'

interface NeuralArtifactProps {
  activeModelIndex: number
  spinTrigger: number
  scrollAngle?: number
  variant?: 'hero' | 'docked'
  onInteractSpin?: () => void
  onSwitchModel?: () => void
  showControls?: boolean
}

interface Vec3 {
  x: number
  y: number
  z: number
  phase: number
  colorIdx: number
}

export function NeuralArtifact({
  activeModelIndex,
  spinTrigger,
  scrollAngle = 0,
  variant = 'hero',
  onInteractSpin,
  onSwitchModel,
  showControls = false,
}: NeuralArtifactProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const floatRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const spinLayerRef = useRef<HTMLDivElement>(null)
  const outerRingRef = useRef<SVGSVGElement>(null)
  const innerRingRef = useRef<SVGSVGElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const modelIdxRef = useRef(activeModelIndex)
  const scrollAngleRef = useRef(scrollAngle)
  const boostVelocityRef = useRef(0)

  useEffect(() => {
    modelIdxRef.current = activeModelIndex
  }, [activeModelIndex])

  useEffect(() => {
    scrollAngleRef.current = scrollAngle
  }, [scrollAngle])

  const currentProject = FLAGSHIP_PROJECTS[activeModelIndex] ?? FLAGSHIP_PROJECTS[0]
  const accentHex = currentProject.accentHex

  // 1. Live 3D Vector Core Canvas (Pure code, zero external images)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const size = variant === 'hero' ? 280 : 250
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // Pre-generate golden-spiral 3D nodes for smooth morphing across topologies
    const nodeCount = 68
    const nodes: Vec3[] = []
    const phi = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2
      const radius = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = phi * i
      nodes.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        phase: (i / nodeCount) * Math.PI * 2,
        colorIdx: i % 4,
      })
    }

    let rafId = 0
    let t = 0
    let isVisible = true

    const draw = () => {
      if (!isVisible) return

      ctx.clearRect(0, 0, size, size)
      const cx = size / 2
      const cy = size / 2
      const mode = modelIdxRef.current
      const primaryColor = GOOGLE_COLORS_ORDERED[mode % 4]

      // Decay rotational boost velocity smoothly
      boostVelocityRef.current *= 0.94
      t += prefersReduced ? 0 : 0.014 + boostVelocityRef.current * 0.09

      const rotY = t + (scrollAngleRef.current * Math.PI) / 180
      const rotX = Math.sin(t * 0.65) * 0.38

      // Subtle inner radial core glow
      const coreGlow = ctx.createRadialGradient(cx, cy, 6, cx, cy, size * 0.44)
      coreGlow.addColorStop(0, `${primaryColor}55`)
      coreGlow.addColorStop(0.55, `${primaryColor}16`)
      coreGlow.addColorStop(1, 'rgba(13, 14, 18, 0)')
      ctx.fillStyle = coreGlow
      ctx.beginPath()
      ctx.arc(cx, cy, size * 0.44, 0, Math.PI * 2)
      ctx.fill()

      const projected: { x: number; y: number; z: number; color: string; r: number }[] = []

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        let px = n.x
        let py = n.y
        let pz = n.z

        if (mode === 0) {
          // ELIPSE RAG: Expanding semantic embedding sphere with radial pulse
          const pulse = 1 + Math.sin(t * 2 + n.phase * 2) * 0.08
          px *= pulse
          py *= pulse
          pz *= pulse
        } else if (mode === 1) {
          // LLAMA GPT: Privacy torus shield geometry
          const major = 0.72
          const minor = 0.34
          const u = n.phase * 3
          const v = n.phase * 7 + t * 0.6
          px = (major + minor * Math.cos(v)) * Math.cos(u)
          py = (major + minor * Math.cos(v)) * Math.sin(u)
          pz = minor * Math.sin(v)
        } else if (mode === 2) {
          // TEACHING AI: Whisper audio double-helix frequency wave
          const angle = n.phase * 4 + t * 1.1
          const strand = i % 2 === 0 ? 1 : -1
          const amp = 0.48 + Math.sin(t * 3 + n.phase * 6) * 0.16
          px = Math.cos(angle) * amp * strand
          py = (i / nodeCount) * 1.8 - 0.9
          pz = Math.sin(angle) * amp * strand
        } else {
          // CHURN ML: Dual-cluster decision manifold with hyper-plane
          const cluster = i % 2 === 0 ? -0.44 : 0.44
          px = n.x * 0.56 + cluster
          py = n.y * 0.56 + (cluster > 0 ? 0.22 : -0.22)
          pz = n.z * 0.56
        }

        // 3D rotation Y then X
        const x1 = px * Math.cos(rotY) - pz * Math.sin(rotY)
        const z1 = px * Math.sin(rotY) + pz * Math.cos(rotY)
        const y2 = py * Math.cos(rotX) - z1 * Math.sin(rotX)
        const z2 = py * Math.sin(rotX) + z1 * Math.cos(rotX)

        const fov = 2.85
        const scale = fov / (fov - z2)
        const radiusScale = size * 0.31

        const sx = cx + x1 * radiusScale * scale
        const sy = cy + y2 * radiusScale * scale
        const nodeColor =
          i % 5 === 0 ? GOOGLE_COLORS_ORDERED[n.colorIdx] : primaryColor

        projected.push({
          x: sx,
          y: sy,
          z: z2,
          color: nodeColor,
          r: Math.max(1.3, 2.5 * scale),
        })
      }

      // Draw semantic vector edges between nearest projected nodes
      const maxLinkDist = variant === 'hero' ? 46 : 40
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i]
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < maxLinkDist) {
            const depthAlpha = Math.max(0.08, (a.z + b.z + 2) * 0.16)
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = primaryColor
            ctx.globalAlpha = (1 - dist / maxLinkDist) * depthAlpha * 0.85
            ctx.lineWidth = 0.9
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }

      // Sort by depth and paint crisp glowing vector nodes
      projected.sort((a, b) => a.z - b.z)
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i]
        const alpha = Math.max(0.28, Math.min(1, (p.z + 1.35) / 2.2))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = alpha
        ctx.fill()
        ctx.globalAlpha = 1
      }

      // Center precision nucleus ring
      ctx.beginPath()
      ctx.arc(cx, cy, 12 + Math.sin(t * 2.5) * 1.8, 0, Math.PI * 2)
      ctx.strokeStyle = primaryColor
      ctx.globalAlpha = 0.55
      ctx.lineWidth = 1.4
      ctx.stroke()
      ctx.globalAlpha = 1

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleNow = entries[0]?.isIntersecting ?? true
        if (visibleNow && !isVisible) {
          isVisible = true
          if (!prefersReduced) rafId = requestAnimationFrame(draw)
        } else if (!visibleNow) {
          isVisible = false
          cancelAnimationFrame(rafId)
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas)

    draw()

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [variant])

  // 2. GSAP Float, Mouse-Tracking 3D Tilt & Continuous Ring Orbit
  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) return

      if (floatRef.current) {
        gsap.to(floatRef.current, {
          y: variant === 'hero' ? -14 : -9,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }

      if (outerRingRef.current) {
        gsap.to(outerRingRef.current, {
          rotation: 360,
          duration: 28,
          repeat: -1,
          ease: 'none',
        })
      }

      if (innerRingRef.current) {
        gsap.to(innerRingRef.current, {
          rotation: -360,
          duration: 18,
          repeat: -1,
          ease: 'none',
        })
      }

      if (!tiltRef.current) return
      const rotXTo = gsap.quickTo(tiltRef.current, 'rotateX', {
        duration: 0.55,
        ease: 'power3.out',
      })
      const rotYTo = gsap.quickTo(tiltRef.current, 'rotateY', {
        duration: 0.55,
        ease: 'power3.out',
      })

      const handlePointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse' || !wrapperRef.current) return
        const rect = wrapperRef.current.getBoundingClientRect()
        const nx = (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth * 0.45)
        const ny = (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight * 0.45)
        const clampedX = Math.max(-1, Math.min(1, nx))
        const clampedY = Math.max(-1, Math.min(1, ny))
        rotYTo(clampedX * 18)
        rotXTo(-clampedY * 14)
      }

      const handleLeave = () => {
        rotXTo(0)
        rotYTo(0)
      }

      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      document.addEventListener('mouseleave', handleLeave)

      return () => {
        window.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('mouseleave', handleLeave)
      }
    },
    { scope: wrapperRef, dependencies: [variant] },
  )

  // 3. Tactile 360° Spin Burst on manual "Rotate Core" click
  useGSAP(
    () => {
      if (spinTrigger === 0 || !spinLayerRef.current) return
      boostVelocityRef.current = 1.65
      gsap.fromTo(
        spinLayerRef.current,
        { rotateY: 0, scale: 1 },
        {
          rotateY: 360,
          scale: 1.045,
          duration: 0.95,
          ease: 'power3.inOut',
          onComplete: () => {
            if (spinLayerRef.current) {
              gsap.set(spinLayerRef.current, { rotateY: 0, scale: 1 })
            }
          },
        },
      )
    },
    { scope: wrapperRef, dependencies: [spinTrigger] },
  )

  // 4. Smooth Model Morph Pulse on Active Project Change
  useGSAP(
    () => {
      if (!spinLayerRef.current) return
      boostVelocityRef.current = Math.max(boostVelocityRef.current, 0.9)
      gsap.fromTo(
        spinLayerRef.current,
        { scale: 0.95 },
        { scale: 1, duration: 0.52, ease: 'back.out(1.8)' },
      )
    },
    { scope: wrapperRef, dependencies: [activeModelIndex] },
  )

  const shellSizeClass =
    variant === 'hero'
      ? 'h-[310px] w-[310px] sm:h-[370px] sm:w-[370px] lg:h-[405px] lg:w-[405px]'
      : 'h-[275px] w-[275px] sm:h-[320px] sm:w-[320px]'

  return (
    <div ref={wrapperRef} className="relative flex flex-col items-center justify-center select-none">
      {/* Studio Ambient 4-Color Halo Behind the 3D Core */}
      <div
        className="pointer-events-none absolute h-[74%] w-[74%] rounded-full blur-[68px] transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${accentHex}44 0%, rgba(66,133,244,0.12) 48%, transparent 74%)`,
        }}
      />

      {/* Floating 3D Perspective Stage */}
      <div ref={floatRef} className="neural-stage relative flex items-center justify-center">
        <div
          ref={tiltRef}
          onClick={onInteractSpin}
          role="button"
          tabIndex={0}
          aria-label={`Interactive 3D AI Neural Core currently running ${currentProject.codename}. Click to rotate core.`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onInteractSpin?.()
            }
          }}
          data-cursor="ROTATE"
          className={`neural-preserve-3d relative ${shellSizeClass} flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]`}
        >
          {/* Spin Burst Layer */}
          <div
            ref={spinLayerRef}
            className="neural-preserve-3d relative flex h-full w-full items-center justify-center"
            style={{
              transform: `rotateZ(${scrollAngle * 0.14}deg)`,
            }}
          >
            {/* Outer Precision Telemetry Ring SVG */}
            <svg
              ref={outerRingRef}
              viewBox="0 0 420 420"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Faint studio compass track */}
              <circle
                cx="210"
                cy="210"
                r="202"
                stroke="rgba(13,14,18,0.09)"
                strokeWidth="1"
                strokeDasharray="3 7"
              />
              {/* 4-Color Google Segmented Telemetry Arcs */}
              <circle
                cx="210"
                cy="210"
                r="192"
                stroke="#4285F4"
                strokeWidth={activeModelIndex === 0 ? '4.5' : '2.4'}
                strokeLinecap="round"
                strokeDasharray="195 1012"
                strokeDashoffset="0"
                style={{ transition: 'stroke-width 0.4s ease' }}
              />
              <circle
                cx="210"
                cy="210"
                r="192"
                stroke="#EA4335"
                strokeWidth={activeModelIndex === 1 ? '4.5' : '2.4'}
                strokeLinecap="round"
                strokeDasharray="195 1012"
                strokeDashoffset="-301"
                style={{ transition: 'stroke-width 0.4s ease' }}
              />
              <circle
                cx="210"
                cy="210"
                r="192"
                stroke="#FBBC05"
                strokeWidth={activeModelIndex === 2 ? '4.5' : '2.4'}
                strokeLinecap="round"
                strokeDasharray="195 1012"
                strokeDashoffset="-602"
                style={{ transition: 'stroke-width 0.4s ease' }}
              />
              <circle
                cx="210"
                cy="210"
                r="192"
                stroke="#34A853"
                strokeWidth={activeModelIndex === 3 ? '4.5' : '2.4'}
                strokeLinecap="round"
                strokeDasharray="195 1012"
                strokeDashoffset="-903"
                style={{ transition: 'stroke-width 0.4s ease' }}
              />
              {/* Precision Cardinal Nodes */}
              <circle cx="210" cy="18" r="4" fill="#4285F4" />
              <circle cx="402" cy="210" r="4" fill="#EA4335" />
              <circle cx="210" cy="402" r="4" fill="#FBBC05" />
              <circle cx="18" cy="210" r="4" fill="#34A853" />
            </svg>

            {/* Counter-Rotating Inner Gyroscope Ring */}
            <svg
              ref={innerRingRef}
              viewBox="0 0 360 360"
              fill="none"
              className="pointer-events-none absolute inset-[8.5%] h-[83%] w-[83%]"
            >
              <circle
                cx="180"
                cy="180"
                r="168"
                stroke={accentHex}
                strokeOpacity="0.48"
                strokeWidth="1.6"
                strokeDasharray="14 10 4 10"
                style={{ transition: 'stroke 0.45s ease' }}
              />
              <circle
                cx="180"
                cy="180"
                r="156"
                stroke="rgba(13,14,18,0.14)"
                strokeWidth="1"
              />
            </svg>

            {/* Sculpted Obsidian & Studio Glass Hardware Sphere Chassis */}
            <div
              className="relative flex h-[74%] w-[74%] items-center justify-center overflow-hidden rounded-full border-2 bg-[#0D0E12] shadow-[0_32px_70px_-18px_rgba(13,14,18,0.52),inset_0_2px_18px_rgba(255,255,255,0.22)] transition-colors duration-500"
              style={{
                borderColor: `${accentHex}88`,
                transform: 'translateZ(26px)',
              }}
            >
              {/* Specular Studio Light Reflection */}
              <div
                className="pointer-events-none absolute -top-12 -left-10 h-40 w-44 rounded-full opacity-30 blur-xl"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%)',
                }}
              />

              {/* Subtle Equatorial Grid Inside Core */}
              <div className="pointer-events-none absolute inset-0 opacity-25 obsidian-grid-bg" />

              {/* Live 3D Vector Point Cloud Canvas */}
              <canvas
                ref={canvasRef}
                className="relative z-10 h-full w-full"
                aria-hidden="true"
              />

              {/* Top Hardware Bezel Micro-Telemetry */}
              <div className="pointer-events-none absolute top-4 left-0 right-0 z-20 flex flex-col items-center">
                <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: accentHex }}
                  />
                  <span className="font-mono text-[9px] font-semibold tracking-[0.2em] text-white/90 uppercase">
                    {currentProject.coreModeLabel}
                  </span>
                </div>
              </div>

              {/* Bottom Hardware Bezel Model Readout */}
              <div className="pointer-events-none absolute bottom-4 left-0 right-0 z-20 flex flex-col items-center gap-1">
                <span className="font-display text-xs sm:text-sm font-bold tracking-[0.16em] text-white uppercase">
                  {currentProject.codename}
                </span>
                <div className="flex items-center gap-1">
                  {GOOGLE_COLORS_ORDERED.map((hex, i) => (
                    <span
                      key={hex}
                      className="h-1.5 rounded-full transition-all duration-300"
                      style={{
                        width: i === activeModelIndex ? '16px' : '5px',
                        backgroundColor: hex,
                        opacity: i === activeModelIndex ? 1 : 0.38,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Realistic Ground Contact Shadow */}
      <div
        className="pointer-events-none mt-4 h-5 w-44 rounded-full blur-xl transition-all duration-500"
        style={{
          background: `radial-gradient(ellipse at center, rgba(13,14,18,0.28) 0%, ${accentHex}22 50%, transparent 75%)`,
        }}
      />

      {/* Interactive Controls: Rotate Core & Switch Model */}
      {showControls && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onInteractSpin}
            data-cursor="ROTATE"
            className="group inline-flex items-center gap-2 rounded-full border border-[#0D0E12]/15 bg-white px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0D0E12] uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#4285F4] hover:shadow-md active:translate-y-0"
          >
            <svg
              className="h-3.5 w-3.5 text-[#4285F4] transition-transform duration-500 group-hover:rotate-180"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" strokeLinecap="round" />
              <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Rotate Core
          </button>

          <button
            type="button"
            onClick={onSwitchModel}
            data-cursor="SWITCH"
            className="group inline-flex items-center gap-2 rounded-full bg-[#0D0E12] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
          >
            <span
              className="h-2 w-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: accentHex }}
            />
            Switch Model
            <span className="text-white/50">
              {String(activeModelIndex + 1).padStart(2, '0')}/04
            </span>
          </button>
        </div>
      )}
    </div>
  )
}
