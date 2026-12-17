import { useEffect, useRef } from 'react'
import { GOOGLE_COLORS_ORDERED } from '../data/portfolioData'

interface DotNode {
  baseX: number
  baseY: number
  x: number
  y: number
  vx: number
  vy: number
  color: string
  glow: number
}

export function SpatialDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarse = window.matchMedia('(pointer: coarse)').matches

    let width = 0
    let height = 0
    let dpr = 1
    let dots: DotNode[] = []
    let rafId = 0
    let isVisible = true

    const mouse = { x: -9999, y: -9999, active: false }

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const spacing = width < 640 ? 34 : 38
      const cols = Math.ceil(width / spacing) + 1
      const rows = Math.ceil(height / spacing) + 1
      const offsetX = (width - (cols - 1) * spacing) / 2
      const offsetY = (height - (rows - 1) * spacing) / 2

      const nextDots: DotNode[] = []
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing
          const by = offsetY + r * spacing
          const color = GOOGLE_COLORS_ORDERED[(r + c) % GOOGLE_COLORS_ORDERED.length]
          nextDots.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            color,
            glow: 0,
          })
        }
      }
      dots = nextDots
    }

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = 'rgba(13, 14, 18, 0.13)'
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        ctx.beginPath()
        ctx.arc(d.baseX, d.baseY, 1.45, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const renderFrame = () => {
      if (!isVisible) return

      ctx.clearRect(0, 0, width, height)
      const radius = 165
      const radiusSq = radius * radius
      const energized: DotNode[] = []

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]

        if (mouse.active) {
          const dx = d.x - mouse.x
          const dy = d.y - mouse.y
          const distSq = dx * dx + dy * dy

          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq)
            const force = (1 - dist / radius) * 3.4
            d.vx += (dx / dist) * force
            d.vy += (dy / dist) * force
            d.glow = Math.min(1, d.glow + (1 - dist / radius) * 0.25)
          } else {
            d.glow *= 0.91
          }
        } else {
          d.glow *= 0.92
        }

        // Spring return to base position
        d.vx += (d.baseX - d.x) * 0.095
        d.vy += (d.baseY - d.y) * 0.095
        d.vx *= 0.78
        d.vy *= 0.78
        d.x += d.vx
        d.y += d.vy

        if (d.glow > 0.22) {
          energized.push(d)
        }

        const r = 1.45 + d.glow * 2.15
        ctx.beginPath()
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2)

        if (d.glow > 0.06) {
          ctx.fillStyle = d.color
          ctx.globalAlpha = 0.22 + d.glow * 0.78
          ctx.fill()
          ctx.globalAlpha = 1
        } else {
          ctx.fillStyle = 'rgba(13, 14, 18, 0.14)'
          ctx.fill()
        }
      }

      // Subtle vector edges connecting closely illuminated dots around the cursor
      if (energized.length > 1) {
        const limit = Math.min(energized.length, 28)
        for (let i = 0; i < limit; i++) {
          const a = energized[i]
          for (let j = i + 1; j < limit; j++) {
            const b = energized[j]
            const dx = a.x - b.x
            const dy = a.y - b.y
            const dist = Math.hypot(dx, dy)
            if (dist < 62) {
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.strokeStyle = a.color
              ctx.globalAlpha = (1 - dist / 62) * Math.min(a.glow, b.glow) * 0.34
              ctx.lineWidth = 1
              ctx.stroke()
              ctx.globalAlpha = 1
            }
          }
        }
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    buildGrid()

    if (prefersReduced || isCoarse) {
      drawStatic()
      const handleResize = () => {
        buildGrid()
        drawStatic()
      }
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active =
        mouse.x >= -60 &&
        mouse.x <= rect.width + 60 &&
        mouse.y >= -60 &&
        mouse.y <= rect.height + 60
    }

    const handlePointerLeave = () => {
      mouse.active = false
    }

    const handleResize = () => {
      buildGrid()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleNow = entries[0]?.isIntersecting ?? true
        if (visibleNow && !isVisible) {
          isVisible = true
          rafId = requestAnimationFrame(renderFrame)
        } else if (!visibleNow) {
          isVisible = false
          cancelAnimationFrame(rafId)
        }
      },
      { threshold: 0.02 },
    )
    observer.observe(canvas)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('resize', handleResize)

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
