import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Cpu, Layers, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import {
  FLAGSHIP_PROJECTS,
  GOOGLE_PALETTE,
  type ProjectItem,
} from '../data/portfolioData'
import { NeuralArtifact } from './NeuralArtifact'

gsap.registerPlugin(ScrollTrigger)

interface ProjectShowcaseProps {
  activeModelIndex: number
  onSelectModel: (index: number) => void
  onOpenProject: (project: ProjectItem) => void
}

export function ProjectShowcase({
  activeModelIndex,
  onSelectModel,
  onOpenProject,
}: ProjectShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [dockSpinTrigger, setDockSpinTrigger] = useState(0)
  const [dockScrollAngle, setDockScrollAngle] = useState(0)

  const activeProject = FLAGSHIP_PROJECTS[activeModelIndex] ?? FLAGSHIP_PROJECTS[0]
  const activeColor = GOOGLE_PALETTE[activeProject.colorKey]

  // GSAP ScrollTrigger: sync docked 3D Neural Core across all 4 flagship spec cards
  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const cards = Array.from(
        section.querySelectorAll<HTMLElement>('.project-spec-card'),
      )

      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 54%',
          end: 'bottom 46%',
          onEnter: () => onSelectModel(idx),
          onEnterBack: () => onSelectModel(idx),
        })
      })

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!prefersReduced) {
        const proxy = { angle: 0 }
        gsap.to(proxy, {
          angle: 480,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top center',
            end: 'bottom center',
            scrub: 0.7,
            onUpdate: () => setDockScrollAngle(proxy.angle),
          },
        })
      }
    },
    { scope: sectionRef },
  )

  const jumpToCard = (idx: number) => {
    onSelectModel(idx)
    const target = document.getElementById(`project-card-${FLAGSHIP_PROJECTS[idx].id}`)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[#F8F9FA] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header + Quick Selector Tabs */}
        <div className="flex flex-col justify-between gap-6 pb-12 sm:pb-16 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D0E12]/12 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#0D0E12]/70 uppercase shadow-xs">
              <Cpu className="h-3.5 w-3.5 text-[#4285F4]" />
              <span>01 // FLAGSHIP AI SYSTEMS</span>
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.04em] leading-[0.95] text-[#0D0E12]">
              ENGINEERED FOR{' '}
              <span className="g-gradient-text font-syne font-extrabold">
                REAL SCALE
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#0D0E12]/68 leading-relaxed">
              Scroll through each specification card to morph the live 3D Neural Core across
              Ritik&apos;s four flagship AI &amp; Data Science architectures. Click any card
              to inspect its full case study.
            </p>
          </div>

          {/* HydroFlow-style Variant Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {FLAGSHIP_PROJECTS.map((proj, idx) => {
              const isSelected = idx === activeModelIndex
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => jumpToCard(idx)}
                  data-cursor="SWITCH"
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] transition-all ${
                    isSelected
                      ? 'border-[#0D0E12] bg-[#0D0E12] text-white shadow-md'
                      : 'border-[#0D0E12]/12 bg-white text-[#0D0E12]/75 hover:border-[#0D0E12]/30'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: proj.accentHex }}
                  />
                  <span>{proj.codename}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Split Sticky Showcase Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Docked 3D Neural Core Pedestal */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="studio-card relative overflow-hidden rounded-[2rem] p-6 sm:p-7">
              {/* Top Active Google Accent Bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1.5 transition-colors duration-500"
                style={{ backgroundColor: activeProject.accentHex }}
              />

              {/* Pedestal Header Telemetry */}
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#0D0E12]/8">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#0D0E12]/50 uppercase">
                    DOCKED NEURAL CORE
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0D0E12]">
                    {activeProject.codename}{' '}
                    <span className="font-mono text-xs font-medium text-[#0D0E12]/50">
                      // {activeProject.coreModeLabel}
                    </span>
                  </h3>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase"
                  style={{
                    backgroundColor: activeColor.softBg,
                    color:
                      activeProject.colorKey === 'yellow'
                        ? '#9A6700'
                        : activeProject.accentHex,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: activeProject.accentHex }}
                  />
                  LIVE SYNC
                </span>
              </div>

              {/* Docked 3D Neural Artifact */}
              <div className="py-5">
                <NeuralArtifact
                  activeModelIndex={activeModelIndex}
                  spinTrigger={dockSpinTrigger}
                  scrollAngle={dockScrollAngle}
                  variant="docked"
                  onInteractSpin={() => setDockSpinTrigger((p) => p + 1)}
                  onSwitchModel={() =>
                    onSelectModel((activeModelIndex + 1) % FLAGSHIP_PROJECTS.length)
                  }
                  showControls
                />
              </div>

              {/* Live Hardware Telemetry Spec Table */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#0D0E12]/8 pt-4">
                <div className="rounded-xl bg-[#F8F9FA] p-3 border border-[#0D0E12]/6">
                  <span className="block font-mono text-[9px] font-semibold tracking-[0.16em] text-[#0D0E12]/48 uppercase">
                    ENGINE
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] font-bold text-[#0D0E12] truncate">
                    {activeProject.coreTelemetry.engine}
                  </span>
                </div>
                <div className="rounded-xl bg-[#F8F9FA] p-3 border border-[#0D0E12]/6">
                  <span className="block font-mono text-[9px] font-semibold tracking-[0.16em] text-[#0D0E12]/48 uppercase">
                    VECTOR / SCALE
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] font-bold text-[#0D0E12] truncate">
                    {activeProject.coreTelemetry.vectorSpec}
                  </span>
                </div>
                <div className="rounded-xl bg-[#F8F9FA] p-3 border border-[#0D0E12]/6">
                  <span className="block font-mono text-[9px] font-semibold tracking-[0.16em] text-[#0D0E12]/48 uppercase">
                    RUNTIME
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] font-bold text-[#0D0E12] truncate">
                    {activeProject.coreTelemetry.runtime}
                  </span>
                </div>
                <div className="rounded-xl bg-[#F8F9FA] p-3 border border-[#0D0E12]/6">
                  <span className="block font-mono text-[9px] font-semibold tracking-[0.16em] text-[#0D0E12]/48 uppercase">
                    PROFILE
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] font-bold text-[#0D0E12] truncate">
                    {activeProject.coreTelemetry.throughput}
                  </span>
                </div>
              </div>

              {/* Quick Open Active Case Study Button */}
              <button
                type="button"
                onClick={() => onOpenProject(activeProject)}
                data-cursor="OPEN"
                className="mt-4 flex w-full items-center justify-between rounded-2xl bg-[#0D0E12] px-4 py-3 text-xs font-semibold text-white transition-all hover:bg-[#191B23]"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5" style={{ color: activeProject.accentHex }} />
                  Open {activeProject.codename} Case Study Drawer
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/75" />
              </button>
            </div>
          </div>

          {/* Right Scrollable HydroFlow Spec-Card Column */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            {FLAGSHIP_PROJECTS.map((project, idx) => {
              const isActive = idx === activeModelIndex
              const palette = GOOGLE_PALETTE[project.colorKey]
              const readableAccent =
                project.colorKey === 'yellow' ? '#9A6700' : project.accentHex

              return (
                <article
                  key={project.id}
                  id={`project-card-${project.id}`}
                  onClick={() => onOpenProject(project)}
                  onMouseEnter={() => onSelectModel(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onOpenProject(project)
                    }
                  }}
                  data-cursor="INSPECT"
                  className={`project-spec-card studio-card group relative overflow-hidden rounded-[2rem] p-6 sm:p-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] ${
                    isActive ? 'ring-2 ring-offset-2 ring-offset-[#F8F9FA]' : ''
                  }`}
                  style={
                    isActive
                      ? { ['--tw-ring-color' as string]: project.accentHex }
                      : undefined
                  }
                >
                  {/* Signature Top Accent Bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1.5"
                    style={{ backgroundColor: project.accentHex }}
                  />

                  {/* Spec Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] uppercase"
                        style={{
                          backgroundColor: palette.softBg,
                          color: readableAccent,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: project.accentHex }}
                        />
                        {project.indexLabel}
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0D0E12]/50 uppercase">
                        {project.category}
                      </span>
                    </div>

                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0D0E12]/12 bg-[#F8F9FA] text-[#0D0E12] transition-all duration-300 group-hover:bg-[#0D0E12] group-hover:text-white group-hover:rotate-12">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="mt-4">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-[-0.03em] leading-tight text-[#0D0E12]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#0D0E12]/68 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* HydroFlow-Style Bold Spec Metrics Band */}
                  <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3 rounded-2xl border border-[#0D0E12]/10 bg-[#F8F9FA] p-3.5 sm:p-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col">
                        <span className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] text-[#0D0E12]/50 uppercase">
                          {metric.label}
                        </span>
                        <span
                          className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] tabular-nums"
                          style={{ color: readableAccent }}
                        >
                          {metric.value}
                        </span>
                        <span className="mt-0.5 text-[11px] leading-snug text-[#0D0E12]/65">
                          {metric.subtext}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* STACK / INGREDIENTS Pill Strip */}
                  <div className="mt-6">
                    <div className="flex items-center gap-2 mb-2.5">
                      <Layers className="h-3.5 w-3.5 text-[#0D0E12]/50" />
                      <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#0D0E12]/60 uppercase">
                        STACK / INGREDIENTS
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#0D0E12]/12 bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#0D0E12]/85 transition-colors group-hover:border-[#0D0E12]/25"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ARCHITECTURE OVERVIEW + Pure-Code Pipeline Nodes */}
                  <div className="mt-6 border-t border-[#0D0E12]/8 pt-5">
                    <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#0D0E12]/60 uppercase">
                      ARCHITECTURE OVERVIEW
                    </span>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#0D0E12]/72">
                      {project.architectureOverview}
                    </p>

                    {/* 4-Stage Architectural Flow Bar */}
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {project.pipeline.map((step, sIdx) => (
                        <div
                          key={step.code}
                          className="relative rounded-xl border border-[#0D0E12]/8 bg-[#F8F9FA] px-3 py-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className="font-mono text-[9px] font-bold tracking-[0.14em]"
                              style={{ color: readableAccent }}
                            >
                              {String(sIdx + 1).padStart(2, '0')} · {step.code}
                            </span>
                          </div>
                          <p className="mt-1 font-display text-xs font-bold text-[#0D0E12]">
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-[10px] leading-tight text-[#0D0E12]/58">
                            {step.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#0D0E12]/8 pt-4">
                    <span className="font-mono text-[11px] font-semibold text-[#0D0E12]/55 group-hover:text-[#0D0E12] transition-colors">
                      Click to open full architecture &amp; visual telemetry
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.08em]"
                      style={{ color: readableAccent }}
                    >
                      Case Study
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
