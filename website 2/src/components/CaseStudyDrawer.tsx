import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import {
  FLAGSHIP_PROJECTS,
  GOOGLE_PALETTE,
  type ProjectItem,
} from '../data/portfolioData'

interface CaseStudyDrawerProps {
  project: ProjectItem | null
  onClose: () => void
  onSelectProject: (project: ProjectItem) => void
}

/** Pure-code interactive SVG system & data visualization per project (zero external URLs) */
function ArchitectureVisual({ project }: { project: ProjectItem }) {
  const accent = project.accentHex
  const chartType = project.caseStudy.chartType

  if (chartType === 'rag-corpus') {
    const bars = [
      { label: 'SC PDFs', val: 84, text: '24,522 docs', color: '#4285F4' },
      { label: 'Chunks', val: 94, text: '300K+ vectors', color: '#EA4335' },
      { label: 'Top-K', val: 68, text: 'Cosine Search', color: '#FBBC05' },
      { label: 'Llama 3', val: 90, text: 'Grounded .docx', color: '#34A853' },
    ]
    return (
      <div className="rounded-2xl border border-[#0D0E12]/10 bg-[#0D0E12] p-5 text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase">
            ELIPSE VECTOR RETRIEVAL TOPOLOGY
          </span>
          <span className="rounded-full bg-[#4285F4]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#4285F4]">
            CHROMADB + LLAMA 3
          </span>
        </div>
        <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="ELIPSE RAG vector throughput visualization">
          <defs>
            <linearGradient id="ragLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="35%" stopColor="#EA4335" />
              <stop offset="70%" stopColor="#FBBC05" />
              <stop offset="100%" stopColor="#34A853" />
            </linearGradient>
          </defs>
          <path
            d="M 45 104 Q 145 36, 230 74 T 415 36"
            fill="none"
            stroke="url(#ragLine)"
            strokeWidth="2.5"
            strokeDasharray="6 5"
            opacity="0.7"
          />
          {bars.map((b, i) => {
            const x = 22 + i * 110
            const barH = b.val * 0.85
            const y = 116 - barH
            return (
              <g key={b.label}>
                <rect x={x} y={24} width={78} height={92} rx={10} fill="rgba(255,255,255,0.05)" />
                <rect x={x} y={y} width={78} height={barH} rx={10} fill={b.color} opacity="0.9" />
                <text x={x + 39} y={134} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="700">
                  {b.label}
                </text>
                <text x={x + 39} y={148} textAnchor="middle" fill="rgba(255,255,255,0.62)" fontSize="9" fontFamily="monospace">
                  {b.text}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    )
  }

  if (chartType === 'local-latency') {
    return (
      <div className="rounded-2xl border border-[#0D0E12]/10 bg-[#0D0E12] p-5 text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase">
            AIR-GAPPED LOCALHOST ISOLATION BOUNDARY
          </span>
          <span className="rounded-full bg-[#EA4335]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#EA4335]">
            0 CLOUD CALLS
          </span>
        </div>
        <svg viewBox="0 0 460 148" className="w-full h-auto" role="img" aria-label="Llama GPT local isolation architecture diagram">
          <rect x="10" y="12" width="320" height="122" rx="16" fill="rgba(234,67,53,0.08)" stroke="#EA4335" strokeDasharray="6 4" strokeWidth="1.5" />
          <text x="24" y="32" fill="#EA4335" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            LOCAL MACHINE BOUNDARY (127.0.0.1)
          </text>
          {[
            { x: 24, title: 'pywebview', sub: 'HTML/JS UI', c: '#4285F4' },
            { x: 126, title: 'FastAPI', sub: 'Async Bridge', c: '#FBBC05' },
            { x: 228, title: 'Ollama', sub: 'Llama 3.2', c: '#34A853' },
          ].map((box) => (
            <g key={box.title}>
              <rect x={box.x} y={48} width={86} height={66} rx={12} fill="rgba(255,255,255,0.06)" stroke={box.c} strokeWidth="1.4" />
              <text x={box.x + 43} y={78} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="700">
                {box.title}
              </text>
              <text x={box.x + 43} y={95} textAnchor="middle" fill="rgba(255,255,255,0.62)" fontSize="9" fontFamily="monospace">
                {box.sub}
              </text>
            </g>
          ))}
          <path d="M 110 81 L 126 81 M 212 81 L 228 81" stroke="#FFFFFF" strokeWidth="1.8" />
          {/* Blocked External Cloud */}
          <rect x="354" y="34" width="96" height="80" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 4" />
          <line x1="364" y1="44" x2="440" y2="104" stroke="#EA4335" strokeWidth="2" opacity="0.7" />
          <text x="402" y="70" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="10" fontFamily="monospace">
            EXTERNAL
          </text>
          <text x="402" y="86" textAnchor="middle" fill="#EA4335" fontSize="10" fontFamily="monospace" fontWeight="700">
            BLOCKED
          </text>
        </svg>
      </div>
    )
  }

  if (chartType === 'audio-rag') {
    const waveHeights = [18, 34, 52, 26, 60, 44, 24, 56, 68, 38, 22, 48, 62, 34, 28, 54, 42, 20, 38, 58, 30, 18]
    return (
      <div className="rounded-2xl border border-[#0D0E12]/10 bg-[#0D0E12] p-5 text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase">
            WHISPER AUDIO SIGNAL -&gt; SEMANTIC CHUNK PIPELINE
          </span>
          <span className="rounded-full bg-[#FBBC05]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FBBC05]">
            MULTIMODAL CLI
          </span>
        </div>
        <svg viewBox="0 0 460 142" className="w-full h-auto" role="img" aria-label="Whisper transcription waveform and RAG chunking diagram">
          {waveHeights.map((h, i) => {
            const x = 18 + i * 11
            const color = i < 7 ? '#4285F4' : i < 15 ? '#FBBC05' : '#34A853'
            return (
              <rect
                key={i}
                x={x}
                y={64 - h / 2}
                width={6}
                height={h}
                rx={3}
                fill={color}
                opacity="0.9"
              />
            )
          })}
          <path d="M 268 64 L 302 64" stroke="#FBBC05" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="308" y="20" width="136" height="88" rx="14" fill="rgba(251,188,5,0.1)" stroke="#FBBC05" strokeWidth="1.5" />
          <text x="376" y="47" textAnchor="middle" fill="#FBBC05" fontSize="10" fontFamily="monospace" fontWeight="700">
            LLAMA 3.2 CLI
          </text>
          <text x="376" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
            &gt; explain concept
          </text>
          <text x="376" y="84" textAnchor="middle" fill="rgba(255,255,255,0.68)" fontSize="9" fontFamily="monospace">
            [Grounded Answer]
          </text>
          <text x="132" y="124" textAnchor="middle" fill="rgba(255,255,255,0.58)" fontSize="9.5" fontFamily="monospace">
            Whisper ASR -&gt; Timestamped Transcript Chunks
          </text>
        </svg>
      </div>
    )
  }

  // churn-features
  const features = [
    { name: 'Contract Type (Month-to-Month)', weight: 92, color: '#EA4335' },
    { name: 'Subscriber Tenure (Months)', weight: 84, color: '#4285F4' },
    { name: 'Monthly Charges Tier', weight: 76, color: '#FBBC05' },
    { name: 'Tech Support & Add-ons', weight: 64, color: '#34A853' },
  ]
  return (
    <div className="rounded-2xl border border-[#0D0E12]/10 bg-[#0D0E12] p-5 text-white">
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase">
          IBM TELECOM CHURN SIGNAL DRIVERS (EDA + ML)
        </span>
        <span className="rounded-full bg-[#34A853]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#34A853]">
          SCIKIT-LEARN
        </span>
      </div>
      <div className="space-y-3">
        {features.map((feat) => (
          <div key={feat.name}>
            <div className="flex items-center justify-between font-mono text-[11px] mb-1">
              <span className="text-white/85">{feat.name}</span>
              <span style={{ color: feat.color }} className="font-bold">
                {feat.weight}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${feat.weight}%`,
                  backgroundColor: feat.color || accent,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CaseStudyDrawer({
  project,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  useGSAP(
    () => {
      if (!project || !overlayRef.current || !panelRef.current) return
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' },
      )
      gsap.fromTo(
        panelRef.current,
        { x: 64, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.38, ease: 'power3.out' },
      )
    },
    { dependencies: [project?.id] },
  )

  if (!project) return null

  const currentIdx = FLAGSHIP_PROJECTS.findIndex((p) => p.id === project.id)
  const prevProject =
    FLAGSHIP_PROJECTS[(currentIdx - 1 + FLAGSHIP_PROJECTS.length) % FLAGSHIP_PROJECTS.length]
  const nextProject = FLAGSHIP_PROJECTS[(currentIdx + 1) % FLAGSHIP_PROJECTS.length]
  const palette = GOOGLE_PALETTE[project.colorKey]
  const readableAccent =
    project.colorKey === 'yellow' ? '#9A6700' : project.accentHex

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-[80] flex justify-end bg-[#0D0E12]/55 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-[#F8F9FA] shadow-2xl"
      >
        {/* Top Accent Spectrum Strip */}
        <div
          className="sticky top-0 z-20 flex items-center justify-between border-b border-[#0D0E12]/10 bg-white/95 px-6 py-4 backdrop-blur-xl"
          style={{ borderTop: `4px solid ${project.accentHex}` }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] uppercase"
              style={{ backgroundColor: palette.softBg, color: readableAccent }}
            >
              {project.indexLabel}
            </span>
            <span className="font-mono text-xs font-semibold text-[#0D0E12]/60 uppercase">
              CASE STUDY
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            data-cursor="CLOSE"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0D0E12]/12 bg-[#F8F9FA] text-[#0D0E12] transition-colors hover:bg-[#0D0E12] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 space-y-7 p-6 sm:p-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-tight text-[#0D0E12]">
              {project.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#0D0E12]/68 leading-relaxed">
              {project.subtitle}
            </p>
          </div>

          {/* Key Metric Strip */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[#0D0E12]/10 bg-white p-3.5 shadow-xs"
              >
                <span className="block font-mono text-[9px] font-semibold tracking-[0.15em] text-[#0D0E12]/50 uppercase">
                  {m.label}
                </span>
                <span
                  className="mt-1 block font-display text-xl sm:text-2xl font-bold tabular-nums"
                  style={{ color: readableAccent }}
                >
                  {m.value}
                </span>
                <span className="mt-0.5 block text-[11px] text-[#0D0E12]/65">
                  {m.subtext}
                </span>
              </div>
            ))}
          </div>

          {/* Pure-Code Interactive Architecture Visualization */}
          <ArchitectureVisual project={project} />

          {/* Problem & Solution Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#0D0E12]/10 bg-white p-5">
              <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#EA4335] uppercase">
                01 // THE CHALLENGE
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0D0E12]/78">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-[#0D0E12]/10 bg-white p-5">
              <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#34A853] uppercase">
                02 // ENGINEERED SOLUTION
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0D0E12]/78">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Engineering Deep-Dive Checklist */}
          <div className="rounded-2xl border border-[#0D0E12]/10 bg-white p-6">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="h-4 w-4" style={{ color: readableAccent }} />
              <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-[#0D0E12] uppercase">
                SYSTEM ENGINEERING HIGHLIGHTS
              </h3>
            </div>
            <ul className="space-y-3">
              {project.caseStudy.engineeringHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#0D0E12]/80 leading-relaxed">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: readableAccent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack Breakdown */}
          <div className="rounded-2xl border border-[#0D0E12]/10 bg-white p-5">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="h-4 w-4 text-[#0D0E12]/60" />
              <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#0D0E12]/65 uppercase">
                FULL STACK / INGREDIENTS
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#0D0E12]/12 bg-[#F8F9FA] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0D0E12]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Impact Summary */}
          <div
            className="rounded-2xl border p-5"
            style={{
              backgroundColor: palette.softBg,
              borderColor: palette.border,
            }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <ShieldCheck className="h-4 w-4" style={{ color: readableAccent }} />
              <span
                className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase"
                style={{ color: readableAccent }}
              >
                OUTCOME &amp; IMPACT
              </span>
            </div>
            <p className="text-sm font-medium text-[#0D0E12]/85 leading-relaxed">
              {project.caseStudy.impact}
            </p>
          </div>
        </div>

        {/* Drawer Footer Prev / Next Switcher */}
        <div className="sticky bottom-0 flex items-center justify-between gap-3 border-t border-[#0D0E12]/10 bg-white/95 px-6 py-4 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            data-cursor="PREV"
            className="inline-flex items-center gap-2 rounded-full border border-[#0D0E12]/12 bg-[#F8F9FA] px-4 py-2 text-xs font-semibold text-[#0D0E12] transition-colors hover:bg-[#0D0E12] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{prevProject.codename}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            data-cursor="NEXT"
            className="inline-flex items-center gap-2 rounded-full bg-[#0D0E12] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E212B]"
          >
            <span>{nextProject.codename}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
