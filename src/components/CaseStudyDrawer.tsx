import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, GitBranch, X } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../data/portfolioData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { ProjectArtwork } from './ProjectArtwork';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudyDrawer({
  project,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const isClosingRef = useRef(false);

  const { contextSafe } = useGSAP(
    () => {
      if (!project) return;
      isClosingRef.current = false;

      if (scrollBodyRef.current) {
        scrollBodyRef.current.scrollTop = 0;
      }

      if (prefersReducedMotion) {
        gsap.set(backdropRef.current, { opacity: 1 });
        gsap.set(panelRef.current, { xPercent: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.32 })
        .fromTo(
          panelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.52 },
          '-=0.22',
        )
        .fromTo(
          '.drawer-stagger',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.05 },
          '-=0.3',
        );
    },
    { scope: rootRef, dependencies: [project?.id, prefersReducedMotion] },
  );

  const handleAnimatedClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (prefersReducedMotion || !panelRef.current || !backdropRef.current) {
      isClosingRef.current = false;
      onClose();
      return;
    }

    const playExit = contextSafe(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          isClosingRef.current = false;
          onClose();
        },
      });

      tl.to(panelRef.current, {
        xPercent: 100,
        duration: 0.36,
        ease: 'power3.in',
      }).to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.28,
          ease: 'power2.in',
        },
        '-=0.22',
      );
    });

    playExit();
  }, [contextSafe, onClose, prefersReducedMotion]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleAnimatedClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, handleAnimatedClose]);

  if (!project) return null;

  const currentIdx = FLAGSHIP_PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject =
    FLAGSHIP_PROJECTS[(currentIdx - 1 + FLAGSHIP_PROJECTS.length) % FLAGSHIP_PROJECTS.length];
  const nextProject = FLAGSHIP_PROJECTS[(currentIdx + 1) % FLAGSHIP_PROJECTS.length];
  const isLime = project.accent === 'lime';

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[80] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      {/* Dimmed Blur Backdrop */}
      <div
        ref={backdropRef}
        onClick={handleAnimatedClose}
        data-cursor="[INSPECT]"
        className="absolute inset-0 bg-[#09090B]/75 backdrop-blur-sm"
      />

      {/* Slide-Over Dossier Panel */}
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-white/[0.1] bg-[#0D0D10] shadow-2xl will-change-transform"
      >
        {/* Top Drawer Bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#121215] px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em]">
            <span className={isLime ? 'text-[#CCFF00]' : 'text-[#38BDF8]'}>
              CASE STUDY // {project.index}
            </span>
            <span className="hidden text-white/20 sm:inline">|</span>
            <span className="hidden text-[#F4F4F5]/55 sm:inline">{project.telemetryCode}</span>
          </div>

          <button
            type="button"
            onClick={handleAnimatedClose}
            data-cursor="[INSPECT]"
            aria-label="Close case study drawer"
            className="inline-flex items-center gap-2 rounded-sm border border-white/[0.12] bg-[#09090B] px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#F4F4F5] transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
          >
            <span>ESC</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          ref={scrollBodyRef}
          data-lenis-prevent
          className="flex-1 space-y-8 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-8"
        >
          {/* Header Block */}
          <div className="drawer-stagger space-y-4">
            <span
              className={`inline-block rounded-sm border px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase ${
                isLime
                  ? 'border-[#CCFF00]/35 bg-[#CCFF00]/10 text-[#CCFF00]'
                  : 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]'
              }`}
            >
              {project.tag}
            </span>

            <h2
              id="case-study-drawer-title"
              className="font-display text-2xl leading-tight font-bold tracking-tight text-[#F4F4F5] sm:text-4xl"
            >
              {project.title}
            </h2>

            <p className="text-base leading-relaxed text-[#F4F4F5]/75">{project.summary}</p>
          </div>

          {/* Visual System Diagram */}
          <div className="drawer-stagger overflow-hidden rounded-sm border border-white/[0.08] bg-[#0B0B0E]">
            <div className="aspect-[16/9] w-full">
              <ProjectArtwork visualType={project.visualType} />
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="drawer-stagger space-y-3">
            <h3 className="font-mono text-xs tracking-[0.18em] text-[#38BDF8] uppercase">
              KEY METRICS // TELEMETRY
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.keyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-sm border border-white/[0.08] bg-[#121215] p-3.5"
                >
                  <p className="font-display text-xl font-bold text-[#CCFF00] sm:text-2xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-medium text-[#F4F4F5]">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#F4F4F5]/50">{metric.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Deep-Dive Highlights */}
          <div className="drawer-stagger rounded-sm border border-white/[0.08] bg-[#121215] p-5">
            <h3 className="font-mono text-xs tracking-[0.18em] text-[#CCFF00] uppercase">
              SYSTEM IMPLEMENTATION HIGHLIGHTS
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F4F4F5]/80 sm:text-base">
              {project.highlights}
            </p>
          </div>

          {/* Architecture Flow Pipeline */}
          <div className="drawer-stagger space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#38BDF8] uppercase">
              <GitBranch className="h-3.5 w-3.5" />
              <h3>ARCHITECTURE FLOW // PIPELINE</h3>
            </div>

            <div className="relative space-y-3">
              {project.architectureFlow.map((node, idx) => (
                <div
                  key={node.stage}
                  className="relative flex gap-4 rounded-sm border border-white/[0.08] bg-[#121215] p-4"
                >
                  <div className="flex flex-col items-center">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[#CCFF00]/40 bg-[#CCFF00]/10 font-mono text-xs font-semibold text-[#CCFF00]">
                      {node.stage}
                    </span>
                    {idx < project.architectureFlow.length - 1 && (
                      <span className="mt-2 h-full w-[1px] bg-gradient-to-b from-[#CCFF00]/40 to-transparent" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#F4F4F5]">
                        {node.title}
                      </h4>
                      <span className="rounded-sm border border-white/[0.08] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                        {node.tech}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#F4F4F5]/70">{node.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="drawer-stagger space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#CCFF00] uppercase">
              <Cpu className="h-3.5 w-3.5" />
              <h3>TECH STACK</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-white/[0.1] bg-[#121215] px-3 py-1.5 font-mono text-xs text-[#F4F4F5]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Impact & Outcomes */}
          <div className="drawer-stagger space-y-3">
            <h3 className="font-mono text-xs tracking-[0.18em] text-[#38BDF8] uppercase">
              REAL-WORLD IMPACT
            </h3>
            <ul className="space-y-2.5">
              {project.impact.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-sm border border-white/[0.06] bg-[#121215]/70 p-3.5 text-sm leading-relaxed text-[#F4F4F5]/80"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#CCFF00]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Drawer Footer: Prev / Next Switcher */}
        <div className="flex shrink-0 items-center justify-between border-t border-white/[0.08] bg-[#121215] px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            data-cursor="[CASE STUDY]"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-[#F4F4F5]/70 transition-colors hover:text-[#CCFF00]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">PREV:</span> {prevProject.shortTitle}
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            data-cursor="[CASE STUDY]"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-[#F4F4F5]/70 transition-colors hover:text-[#CCFF00]"
          >
            <span className="hidden sm:inline">NEXT:</span> {nextProject.shortTitle}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
