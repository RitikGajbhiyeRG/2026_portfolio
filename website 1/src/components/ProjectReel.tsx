import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Layers, MoveHorizontal } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { ProjectArtwork } from './ProjectArtwork';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProjectReelProps {
  onSelectProject: (project: ProjectItem) => void;
}

const ACCENT_META = {
  lime: {
    pill: 'bg-[#CCFF00] text-[#111111] border-[#111111]',
    cardVariant: 'nb-card',
    metricBg: 'bg-[#ECFCB2]',
    indexBadge: 'bg-[#111111] text-[#CCFF00]',
  },
  sky: {
    pill: 'bg-[#38BDF8] text-[#111111] border-[#111111]',
    cardVariant: 'nb-card nb-card-sky',
    metricBg: 'bg-[#E0F2FE]',
    indexBadge: 'bg-[#111111] text-[#38BDF8]',
  },
  coral: {
    pill: 'bg-[#FF5C35] text-[#FFFFFF] border-[#111111]',
    cardVariant: 'nb-card nb-card-coral',
    metricBg: 'bg-[#FFE4DC]',
    indexBadge: 'bg-[#111111] text-[#FF5C35]',
  },
} as const;

export function ProjectReel({ onSelectProject }: ProjectReelProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const { prefersReducedMotion } = useMotionPreferences();

  // Drag-to-scrub state for tactile horizontal track interaction
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    totalMoved: 0,
  });

  useGSAP(
    () => {
      const pinContainer = pinContainerRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!pinContainer || !viewport || !track) return;

      if (prefersReducedMotion) {
        gsap.set(track, { clearProps: 'all' });
        gsap.set(track.querySelectorAll('.project-art-inner'), { scale: 1 });
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop & Tablet: Pinned horizontal ScrollTrigger reel + SVG 1.12 -> 1 scale
      mm.add('(min-width: 768px)', () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinContainer,
            start: 'top top+=60',
            end: () => `+=${Math.max(getScrollDistance(), 600)}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${self.progress})`;
              }
              const idx = Math.min(
                PROJECTS.length - 1,
                Math.max(0, Math.round(self.progress * (PROJECTS.length - 1)))
              );
              setActiveIndex(idx);
            },
          },
        });

        scrollTriggerRef.current = horizontalTween.scrollTrigger ?? null;

        // Smooth internal SVG artwork scale (1.12 -> 1) as each card enters center viewport
        const cards = gsap.utils.toArray<HTMLElement>('.project-reel-card', track);
        cards.forEach((card) => {
          const artInner = card.querySelector<HTMLElement>('.project-art-inner');
          if (!artInner) return;

          gsap.fromTo(
            artInner,
            { scale: 1.12 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'center center',
                scrub: true,
              },
            }
          );
        });

        return () => {
          scrollTriggerRef.current = null;
        };
      });

      // Mobile: Vertical cards with scroll-triggered SVG scale
      mm.add('(max-width: 767px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.project-reel-card', track);
        cards.forEach((card) => {
          const artInner = card.querySelector<HTMLElement>('.project-art-inner');
          if (!artInner) return;

          gsap.fromTo(
            artInner,
            { scale: 1.12 },
            {
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                end: 'center center',
                scrub: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  const jumpToCard = (index: number) => {
    const st = scrollTriggerRef.current;
    if (st) {
      const targetProgress = index / Math.max(1, PROJECTS.length - 1);
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      return;
    }

    const card = trackRef.current?.querySelectorAll<HTMLElement>('.project-reel-card')[index];
    card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768 || prefersReducedMotion) return;
    if ((e.target as HTMLElement).closest('button')) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      totalMoved: 0,
    };
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    if (!ds.active) return;
    const dx = ds.lastX - e.clientX;
    ds.lastX = e.clientX;
    ds.totalMoved += Math.abs(dx);
    if (Math.abs(dx) > 0) {
      window.scrollBy({ top: dx * 1.35, behavior: 'auto' });
    }
  };

  const handleTrackPointerUp = () => {
    dragStateRef.current.active = false;
  };

  const handleCardClick = (project: ProjectItem) => {
    if (dragStateRef.current.totalMoved > 8) {
      dragStateRef.current.totalMoved = 0;
      return;
    }
    onSelectProject(project);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative border-b-2 border-[#111111] bg-[#EFECE2]"
    >
      <div
        ref={pinContainerRef}
        className="mx-auto flex max-w-[1440px] flex-col justify-center px-4 py-14 sm:px-6 md:min-h-[calc(100vh-60px)] md:py-6 lg:px-10"
      >
        {/* Section Header + Progress Telemetry */}
        <div className="mb-5 flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-4 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#CCFF00] px-3 py-1 font-mono text-xs font-extrabold tracking-widest text-[#111111] shadow-[3px_3px_0px_#111111]">
              <Layers className="h-3.5 w-3.5" />
              <span>01 // SELECTED WORK</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Flagship AI, RAG &amp; ML Builds
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#4A4A54]">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#111111]" />
              <span className="hidden md:inline">SCROLL OR DRAG TRACK • CLICK ANY CARD TO INSPECT</span>
              <span className="md:hidden">TAP ANY PROJECT CARD TO INSPECT ARCHITECTURE</span>
            </div>

            {/* Project Step Indicators + Progress Bar */}
            <div
              data-cursor="[DRAG]"
              className="flex w-full items-center gap-3 md:w-auto"
            >
              <div className="flex items-center gap-1.5">
                {PROJECTS.map((project, idx) => {
                  const isCurrent = activeIndex === idx;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => jumpToCard(idx)}
                      data-cursor="[INSPECT]"
                      className={`border-2 border-[#111111] px-2.5 py-1 font-mono text-[11px] font-extrabold transition-all ${
                        isCurrent
                          ? 'bg-[#CCFF00] text-[#111111] shadow-[3px_3px_0px_#111111]'
                          : 'bg-[#FFFFFF] text-[#4A4A54] hover:bg-[#FEF08A] hover:text-[#111111]'
                      }`}
                    >
                      {project.index}
                    </button>
                  );
                })}
              </div>

              <div className="hidden h-3 w-36 border-2 border-[#111111] bg-[#FFFFFF] p-0.5 md:block">
                <div
                  ref={progressFillRef}
                  style={{ transform: 'scaleX(0.08)' }}
                  className="h-full w-full origin-left bg-[#111111] transition-transform duration-75"
                />
              </div>

              <span className="border-2 border-[#111111] bg-[#FFFFFF] px-2 py-0.5 font-mono text-xs font-extrabold text-[#111111] tabular-nums">
                0{activeIndex + 1} / 0{PROJECTS.length}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Pinned Viewport */}
        <div
          ref={viewportRef}
          data-cursor="[DRAG]"
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={handleTrackPointerUp}
          onPointerLeave={handleTrackPointerUp}
          className="overflow-visible md:overflow-hidden md:py-2"
        >
          <div
            ref={trackRef}
            className="flex flex-col gap-6 md:w-max md:flex-row md:gap-8 md:pr-12 will-change-transform"
          >
            {PROJECTS.map((project) => {
              const accent = ACCENT_META[project.accent];
              return (
                <article
                  key={project.id}
                  onClick={() => handleCardClick(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  data-cursor="[CASE STUDY]"
                  className={`project-reel-card ${accent.cardVariant} group flex w-full shrink-0 flex-col justify-between p-5 select-none md:w-[560px] lg:w-[620px]`}
                >
                  <div>
                    {/* Card Top Metadata Strip */}
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`border-2 border-[#111111] px-2 py-0.5 font-mono text-[11px] font-extrabold tracking-widest ${accent.indexBadge}`}
                        >
                          PRJ // {project.index}
                        </span>
                        <span
                          className={`border-2 px-2.5 py-0.5 font-mono text-[10px] font-extrabold tracking-widest uppercase ${accent.pill}`}
                        >
                          {project.tag}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-extrabold text-[#4A4A54] transition-colors group-hover:text-[#111111]">
                        <span>OPEN ARCHITECTURE</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    {/* Framed Abstract Neo-Brutalist SaaS SVG Data-Viz Artwork */}
                    <div className="relative mb-4 aspect-[640/300] max-h-[255px] w-full overflow-hidden border-2 border-[#111111] bg-[#FAF8F2]">
                      <div className="project-art-inner h-full w-full will-change-transform">
                        <ProjectArtwork type={project.artworkType} />
                      </div>
                    </div>

                    {/* Headline Metric Ribbon */}
                    <div
                      className={`mb-2.5 flex items-center gap-2 border-2 border-[#111111] px-3 py-1.5 font-mono text-[11px] font-extrabold tracking-wide text-[#111111] ${accent.metricBg}`}
                    >
                      <span className="bg-[#111111] px-1.5 py-0.5 text-[10px] text-[#CCFF00]">
                        METRIC
                      </span>
                      <span>{project.headlineMetric}</span>
                    </div>

                    {/* Title & Summary */}
                    <h3 className="font-display text-lg font-bold text-[#111111] sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#4A4A54]">
                      {project.summary}
                    </p>
                  </div>

                  {/* Bottom Stack Pills & Inspection Trigger */}
                  <div className="mt-4 flex flex-col justify-between gap-3 border-t-2 border-[#111111] pt-3.5 sm:flex-row sm:items-end">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border-[1.5px] border-[#111111] bg-[#F7F5EE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#111111]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      data-cursor="[CASE STUDY]"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 border-2 border-[#111111] bg-[#CCFF00] px-3.5 py-2 font-mono text-[11px] font-extrabold tracking-wider text-[#111111] uppercase shadow-[3px_3px_0px_#111111] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#111111]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
