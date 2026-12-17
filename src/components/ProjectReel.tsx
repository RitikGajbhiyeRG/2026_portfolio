import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../data/portfolioData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectReelProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectReel({ onSelectProject }: ProjectReelProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) return;

      const artworks = Array.from(track.querySelectorAll<HTMLElement>('.project-artwork-scale'));

      if (prefersReducedMotion) {
        gsap.set(artworks, { scale: 1 });
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop pinned horizontal reel with per-card 1.15 -> 1 artwork scale
      mm.add('(min-width: 1024px)', () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - (viewport.clientWidth - 64));

        const cards = Array.from(track.querySelectorAll<HTMLElement>('.project-reel-card'));

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.9,
            start: 'top top',
            end: () => `+=${Math.max(1100, getScrollDistance() * 1.15)}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
              }
              const nextIdx = Math.min(
                FLAGSHIP_PROJECTS.length - 1,
                Math.round(self.progress * (FLAGSHIP_PROJECTS.length - 1)),
              );
              setActiveIndex(nextIdx);
            },
          },
        });

        cards.forEach((card, index) => {
          const artwork = card.querySelector<HTMLElement>('.project-artwork-scale');
          if (!artwork) return;

          if (index === 0) {
            gsap.fromTo(
              artwork,
              { scale: 1.15 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 85%',
                  end: 'top top',
                  scrub: true,
                },
              },
            );
          } else {
            gsap.fromTo(
              artwork,
              { scale: 1.15 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontalTween,
                  start: 'left 98%',
                  end: 'left 35%',
                  scrub: true,
                },
              },
            );
          }
        });
      });

      // Mobile / Tablet vertical scroll artwork scale (1.15 -> 1)
      mm.add('(max-width: 1023px)', () => {
        const cards = Array.from(track.querySelectorAll<HTMLElement>('.project-reel-card'));
        cards.forEach((card) => {
          const artwork = card.querySelector<HTMLElement>('.project-artwork-scale');
          if (!artwork) return;

          gsap.fromTo(
            artwork,
            { scale: 1.15 },
            {
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                end: 'top 35%',
                scrub: true,
              },
            },
          );
        });
      });

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#09090B] py-20 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-0 lg:pt-20 lg:pb-8"
    >
      {/* Section Header + Reel Telemetry */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#CCFF00]">
              01 // SELECTED WORK
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl">
              Flagship AI &amp; Data Systems
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#F4F4F5]/65">
              <span className="text-[#38BDF8]">
                {String(activeIndex + 1).padStart(2, '0')} / 0{FLAGSHIP_PROJECTS.length}
              </span>
              <span className="hidden text-white/20 sm:inline">|</span>
              <span className="hidden text-[#F4F4F5]/50 sm:inline">
                CLICK ANY SYSTEM TO OPEN CASE STUDY
              </span>
            </div>

            <div className="hidden h-[2px] w-48 overflow-hidden bg-white/[0.1] lg:block">
              <div
                ref={progressFillRef}
                style={{ transform: 'scaleX(0.08)' }}
                className="h-full w-full origin-left bg-[#CCFF00] will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Pinned Viewport (Desktop) / Stack Grid (Mobile) */}
      <div
        ref={viewportRef}
        data-cursor="[DRAG]"
        className="mx-auto mt-8 w-full max-w-[1440px] px-4 sm:px-8 lg:mt-6 lg:flex lg:flex-1 lg:items-center lg:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="grid grid-cols-1 gap-6 lg:flex lg:flex-nowrap lg:items-stretch lg:gap-8 lg:pr-16 will-change-transform"
        >
          {FLAGSHIP_PROJECTS.map((project) => {
            const isLime = project.accent === 'lime';
            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect case study for ${project.title}`}
                data-cursor="[CASE STUDY]"
                className="project-reel-card group relative flex w-full flex-col overflow-hidden rounded-sm border border-white/[0.08] bg-[#121215] text-left transition-colors duration-300 hover:border-white/[0.22] focus:border-[#CCFF00] focus:outline-none lg:min-h-[430px] lg:max-h-[540px] lg:w-[74vw] lg:max-w-[820px] lg:shrink-0"
              >
                {/* Top Card Telemetry Strip */}
                <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3 font-mono text-[11px] tracking-[0.16em]">
                  <div className="flex items-center gap-3">
                    <span className={isLime ? 'text-[#CCFF00]' : 'text-[#38BDF8]'}>
                      {project.index} //
                    </span>
                    <span className="text-[#F4F4F5]/65">{project.telemetryCode}</span>
                  </div>
                  <span
                    className={`rounded-sm border px-2 py-0.5 text-[10px] uppercase ${
                      isLime
                        ? 'border-[#CCFF00]/35 bg-[#CCFF00]/10 text-[#CCFF00]'
                        : 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]'
                    }`}
                  >
                    {project.tag}
                  </span>
                </div>

                {/* Card Body: Responsive Split on Desktop */}
                <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
                  {/* Artwork Container with 1.15 -> 1 GSAP Scale */}
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.08] bg-[#0B0B0E] lg:col-span-6 lg:aspect-auto lg:border-r lg:border-b-0">
                    <div className="project-artwork-scale h-full w-full will-change-transform">
                      <ProjectArtwork visualType={project.visualType} />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121215]/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20" />
                  </div>

                  {/* Metadata & Summary */}
                  <div className="flex flex-col justify-between gap-5 p-5 sm:p-6 lg:col-span-6">
                    <div className="space-y-3.5">
                      <h3 className="font-display text-xl leading-snug font-bold tracking-tight text-[#F4F4F5] transition-colors group-hover:text-[#CCFF00] sm:text-2xl">
                        {project.title}
                      </h3>

                      <div className="rounded-sm border border-white/[0.08] bg-[#09090B] px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-[#38BDF8]">
                        {project.headlineMetric}
                      </div>

                      <p className="text-sm leading-relaxed text-[#F4F4F5]/75">
                        {project.summary}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-sm border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F4F4F5]/70"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-white/[0.08] pt-3.5 font-mono text-[11px] tracking-[0.14em]">
                        <span className="inline-flex items-center gap-2 text-[#F4F4F5]/55">
                          <Layers className="h-3.5 w-3.5 text-[#38BDF8]" />
                          ARCHITECTURE &amp; IMPACT
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#CCFF00] transition-transform duration-300 group-hover:translate-x-1">
                          OPEN DOSSIER
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Desktop Scroll Hint */}
      <div className="mx-auto hidden w-full max-w-[1440px] items-center justify-between px-8 pt-2 font-mono text-[10px] tracking-[0.18em] text-[#F4F4F5]/45 lg:flex">
        <span>PINNED HORIZONTAL REEL // SCROLL TO TRAVERSE ALL 4 SYSTEMS</span>
        <div className="flex items-center gap-2">
          {FLAGSHIP_PROJECTS.map((item, idx) => (
            <span
              key={item.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'w-8 bg-[#CCFF00]' : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
