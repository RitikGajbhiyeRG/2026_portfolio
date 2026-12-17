import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, GitBranch, X, Zap } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useLenisScroll } from '../context/lenisStore';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { ProjectArtwork } from './ProjectArtwork';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (project: ProjectItem) => void;
}

const ACCENT_BADGE = {
  lime: 'bg-[#CCFF00] text-[#111111]',
  sky: 'bg-[#38BDF8] text-[#111111]',
  coral: 'bg-[#FF5C35] text-[#FFFFFF]',
} as const;

const METRIC_BG = {
  lime: 'bg-[#ECFCB2]',
  sky: 'bg-[#E0F2FE]',
  coral: 'bg-[#FFE4DC]',
} as const;

export function CaseStudyDrawer({ project, onClose, onNavigate }: CaseStudyDrawerProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const { stop, start } = useLenisScroll();
  const { prefersReducedMotion } = useMotionPreferences();

  const isOpen = Boolean(project);
  const projectId = project?.id ?? null;

  const handleAnimatedClose = useCallback(() => {
    if (prefersReducedMotion || !backdropRef.current || !panelRef.current) {
      onClose();
      return;
    }

    const tl = gsap.timeline({ onComplete: onClose });
    tl.to(panelRef.current, {
      xPercent: 100,
      duration: 0.3,
      ease: 'power3.in',
    }).to(
      backdropRef.current,
      {
        opacity: 0,
        duration: 0.22,
        ease: 'power2.in',
      },
      '-=0.18'
    );
  }, [onClose, prefersReducedMotion]);

  // Lock page smooth-scroll without resetting window scroll position
  useEffect(() => {
    if (!isOpen) return;
    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleAnimatedClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, stop, start, handleAnimatedClose]);

  // Scroll drawer content to top when switching projects inside drawer
  useEffect(() => {
    if (projectId && scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [projectId]);

  // Slide-over entry animation
  useGSAP(
    () => {
      if (!isOpen || !backdropRef.current || !panelRef.current) return;

      if (prefersReducedMotion) {
        gsap.set(backdropRef.current, { opacity: 1 });
        gsap.set(panelRef.current, { xPercent: 0 });
        return;
      }

      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );

      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.44, ease: 'expo.out' }
      );
    },
    { dependencies: [isOpen, prefersReducedMotion] }
  );

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-[120] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      {/* Frosted Light/Ink Backdrop */}
      <div
        ref={backdropRef}
        onClick={handleAnimatedClose}
        className="absolute inset-0 bg-[#111111]/45 backdrop-blur-xs"
      />

      {/* Slide-Over Light Neo-Brutalist Inspection Drawer */}
      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l-[3px] border-[#111111] bg-[#F7F5EE] text-[#111111] shadow-[-10px_0px_0px_#111111]"
      >
        {/* Top Drawer Bar */}
        <div className="flex items-center justify-between gap-4 border-b-2 border-[#111111] bg-[#FFFFFF] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span
              className={`border-2 border-[#111111] px-2.5 py-0.5 font-mono text-[11px] font-extrabold tracking-widest uppercase shadow-[2px_2px_0px_#111111] ${ACCENT_BADGE[project.accent]}`}
            >
              CASE STUDY // {project.index}
            </span>
            <span className="font-mono text-xs font-bold text-[#4A4A54]">{project.tag}</span>
          </div>

          <button
            type="button"
            onClick={handleAnimatedClose}
            data-cursor="[CLOSE]"
            aria-label="Close case study drawer"
            className="inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_#111111] transition-all hover:bg-[#FF5C35] hover:text-[#FFFFFF] active:translate-x-[2px] active:translate-y-[2px]"
          >
            <span>ESC</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content Region (data-lenis-prevent isolates wheel scroll) */}
        <div
          ref={scrollBodyRef}
          data-lenis-prevent
          className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7"
        >
          {/* Header & Artwork */}
          <div className="space-y-4">
            <h3
              id="case-study-drawer-title"
              className="font-display text-2xl font-bold text-[#111111] sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed font-medium text-[#4A4A54] sm:text-base">
              {project.summary}
            </p>
            <div className="overflow-hidden border-2 border-[#111111] bg-[#FAF8F2] shadow-[5px_5px_0px_#111111]">
              <ProjectArtwork type={project.artworkType} />
            </div>
          </div>

          {/* Key Metrics Bento Grid */}
          <section className="space-y-3">
            <h4 className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#CCFF00] px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest text-[#111111] uppercase">
              <Zap className="h-3.5 w-3.5" />
              <span>Key Metrics &amp; Telemetry</span>
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {project.metrics.map((metric) => {
                const tint = METRIC_BG[metric.accent ?? 'lime'];
                return (
                  <div
                    key={metric.label}
                    className={`border-2 border-[#111111] p-3.5 shadow-[4px_4px_0px_#111111] ${tint}`}
                  >
                    <p className="font-mono text-[10px] font-bold tracking-wider text-[#4A4A54] uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold text-[#111111]">
                      {metric.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Architecture Flow Pipeline */}
          <section className="space-y-3">
            <h4 className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#38BDF8] px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest text-[#111111] uppercase">
              <GitBranch className="h-3.5 w-3.5" />
              <span>Architecture Flow</span>
            </h4>
            <div className="space-y-2.5">
              {project.architectureFlow.map((node, i) => (
                <div
                  key={node.step}
                  className="relative flex gap-3.5 border-2 border-[#111111] bg-[#FFFFFF] p-4 shadow-[4px_4px_0px_#111111]"
                >
                  <div className="flex flex-col items-center">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#FEF08A] font-mono text-xs font-extrabold text-[#111111]">
                      {node.step}
                    </span>
                    {i < project.architectureFlow.length - 1 && (
                      <span className="mt-1.5 h-full w-0.5 bg-[#111111]/25" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-bold text-[#111111] sm:text-base">
                      {node.title}
                    </p>
                    <p className="text-xs leading-relaxed font-medium text-[#4A4A54] sm:text-sm">
                      {node.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Engineering Implementation Highlights */}
          <section className="space-y-3">
            <h4 className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest text-[#111111] uppercase">
              <Cpu className="h-3.5 w-3.5 text-[#FF5C35]" />
              <span>Engineering Highlights</span>
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-2 border-[#111111] bg-[#FFFFFF] p-3.5 text-sm leading-relaxed font-medium text-[#111111]"
                >
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 border border-[#111111] bg-[#CCFF00]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Impact Highlights */}
          <section className="space-y-3">
            <h4 className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#FF5C35] px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest text-[#FFFFFF] uppercase">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Impact &amp; Engineering Outcomes</span>
            </h4>
            <ul className="space-y-2 border-2 border-[#111111] bg-[#FFFFFF] p-4 shadow-[4px_4px_0px_#111111]">
              {project.impact.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed font-medium text-[#4A4A54]"
                >
                  <span className="font-mono font-extrabold text-[#FF5C35]">→</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack Pills */}
          <section className="space-y-3 pb-2">
            <h4 className="font-mono text-xs font-extrabold tracking-widest text-[#111111] uppercase">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border-2 border-[#111111] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs font-bold text-[#111111] shadow-[3px_3px_0px_#CCFF00,3px_3px_0px_1.5px_#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Drawer Footer: Prev / Next Case Study Switcher */}
        <div className="flex items-center justify-between gap-3 border-t-2 border-[#111111] bg-[#FFFFFF] px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={() => onNavigate(prevProject)}
            data-cursor="[CASE STUDY]"
            className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#F7F5EE] px-3 py-2 font-mono text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_#111111] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[#FEF08A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{prevProject.shortTitle}</span>
            <span className="sm:hidden">PREV</span>
          </button>

          <span className="font-mono text-xs font-extrabold text-[#111111]">
            {project.index} / 0{PROJECTS.length}
          </span>

          <button
            type="button"
            onClick={() => onNavigate(nextProject)}
            data-cursor="[CASE STUDY]"
            className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#CCFF00] px-3 py-2 font-mono text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_#111111] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px]"
          >
            <span className="hidden sm:inline">{nextProject.shortTitle}</span>
            <span className="sm:hidden">NEXT</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </aside>
    </div>
  );
}
