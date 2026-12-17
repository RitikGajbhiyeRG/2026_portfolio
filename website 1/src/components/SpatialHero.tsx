import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowDownRight,
  Copy,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { HERO_KPIS, IDENTITY } from '../data/portfolioData';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { useLenisScroll } from '../context/lenisStore';
import { SpatialGrid } from './SpatialGrid';
import { MagneticButton } from './MagneticButton';

interface SpatialHeroProps {
  revealReady: boolean;
  onCopyEmail: () => void;
}

const ACCENT_STYLES = {
  lime: {
    pillBg: 'bg-[#CCFF00] text-[#111111]',
    valueBg: 'bg-[#ECFCB2]',
    cardClass: 'nb-card',
    dot: 'bg-[#111111]',
  },
  sky: {
    pillBg: 'bg-[#38BDF8] text-[#111111]',
    valueBg: 'bg-[#E0F2FE]',
    cardClass: 'nb-card nb-card-sky',
    dot: 'bg-[#111111]',
  },
  coral: {
    pillBg: 'bg-[#FF5C35] text-[#FFFFFF]',
    valueBg: 'bg-[#FFE4DC]',
    cardClass: 'nb-card nb-card-coral',
    dot: 'bg-[#FFFFFF]',
  },
} as const;

export function SpatialHero({ revealReady, onCopyEmail }: SpatialHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const headlinePlaneRef = useRef<HTMLDivElement | null>(null);
  const ctaPlaneRef = useRef<HTMLDivElement | null>(null);
  const kpiRefs = useRef<(HTMLDivElement | null)[]>([]);
  const eduCardRef = useRef<HTMLDivElement | null>(null);

  const { isTouchDevice, prefersReducedMotion } = useMotionPreferences();
  const { scrollTo } = useLenisScroll();

  // Staggered masked line reveal + bento KPI entrance after Preloader wipe
  useGSAP(
    () => {
      const scope = sectionRef.current;
      if (!scope) return;

      if (prefersReducedMotion) {
        gsap.set(scope.querySelectorAll('.hero-reveal-line, .hero-fade-up'), {
          clearProps: 'all',
          opacity: 1,
          yPercent: 0,
          y: 0,
        });
        return;
      }

      if (!revealReady) {
        gsap.set(scope.querySelectorAll('.hero-reveal-line'), { yPercent: 105 });
        gsap.set(scope.querySelectorAll('.hero-fade-up'), { y: 26, opacity: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        scope.querySelectorAll('.hero-reveal-line'),
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.08,
        }
      ).fromTo(
        scope.querySelectorAll('.hero-fade-up'),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
        },
        '-=0.52'
      );
    },
    { scope: sectionRef, dependencies: [revealReady, prefersReducedMotion] }
  );

  // Normalized (-1 to +1) spatial Z-depth parallax + 3D perspective tilt
  useGSAP(
    () => {
      if (isTouchDevice || prefersReducedMotion) return;
      const section = sectionRef.current;
      const stage = stageRef.current;
      const headlinePlane = headlinePlaneRef.current;
      const ctaPlane = ctaPlaneRef.current;
      const eduCard = eduCardRef.current;
      if (!section || !stage || !headlinePlane || !ctaPlane) return;

      const stageRotX = gsap.quickTo(stage, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const stageRotY = gsap.quickTo(stage, 'rotationY', { duration: 0.6, ease: 'power3.out' });

      const headX = gsap.quickTo(headlinePlane, 'x', { duration: 0.55, ease: 'power3.out' });
      const headY = gsap.quickTo(headlinePlane, 'y', { duration: 0.55, ease: 'power3.out' });

      const ctaX = gsap.quickTo(ctaPlane, 'x', { duration: 0.45, ease: 'power3.out' });
      const ctaY = gsap.quickTo(ctaPlane, 'y', { duration: 0.45, ease: 'power3.out' });

      const kpiMovers = kpiRefs.current.map((el, index) => {
        if (!el) return null;
        const depth = HERO_KPIS[index]?.depth ?? 1;
        return {
          depth,
          xTo: gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' }),
          yTo: gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' }),
          rotYTo: gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' }),
          rotXTo: gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' }),
        };
      });

      const eduX = eduCard ? gsap.quickTo(eduCard, 'x', { duration: 0.6, ease: 'power3.out' }) : null;
      const eduY = eduCard ? gsap.quickTo(eduCard, 'y', { duration: 0.6, ease: 'power3.out' }) : null;

      let rafId = 0;
      let normX = 0;
      let normY = 0;

      const applyParallax = () => {
        stageRotY(normX * 3.8);
        stageRotX(-normY * 3.2);

        headX(normX * 14);
        headY(normY * 10);

        ctaX(normX * 18);
        ctaY(normY * 12);

        kpiMovers.forEach((mover) => {
          if (!mover) return;
          mover.xTo(normX * 20 * mover.depth);
          mover.yTo(normY * 14 * mover.depth);
          mover.rotYTo(normX * 5 * mover.depth);
          mover.rotXTo(-normY * 4 * mover.depth);
        });

        if (eduX && eduY) {
          eduX(normX * 12);
          eduY(normY * 9);
        }

        rafId = 0;
      };

      const onPointerMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        normX = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width * 0.5)));
        normY = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height * 0.5)));

        if (!rafId) {
          rafId = window.requestAnimationFrame(applyParallax);
        }
      };

      const onPointerReset = () => {
        normX = 0;
        normY = 0;
        if (!rafId) {
          rafId = window.requestAnimationFrame(applyParallax);
        }
      };

      window.addEventListener('mousemove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerReset);

      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onPointerMove);
        document.removeEventListener('mouseleave', onPointerReset);
      };
    },
    { dependencies: [isTouchDevice, prefersReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate flex min-h-[calc(100vh-64px)] items-center overflow-hidden border-b-2 border-[#111111] bg-[#F7F5EE]"
    >
      {/* Interactive Vector-Space HTML5 Canvas Behind Hero */}
      <SpatialGrid />

      {/* Crisp Light Neo-Brutalist Ambient Geometric Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[380px] w-[380px] rounded-full bg-[#CCFF00]/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-[#38BDF8]/20 blur-[115px]"
      />

      {/* 3D Spatial Perspective Stage */}
      <div
        style={{ perspective: '1200px' }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
      >
        <div
          ref={stageRef}
          style={{ transformStyle: 'preserve-3d' }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left 7 Columns: Masked Headline, Bio & Magnetic CTAs */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div ref={headlinePlaneRef} className="space-y-5 will-change-transform">
              {/* Role & Specialty Pills */}
              <div className="hero-fade-up flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#CCFF00] px-3 py-1 font-mono text-[11px] font-extrabold tracking-widest text-[#111111] uppercase shadow-[3px_3px_0px_#111111]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>DATA SCIENCE • ML • GENAI</span>
                </span>
                <span className="inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-bold text-[#111111] shadow-[3px_3px_0px_#111111]">
                  <Terminal className="h-3.5 w-3.5 text-[#FF5C35]" />
                  <span>B.TECH CSE &apos;27</span>
                </span>
              </div>

              {/* Tight-Tracked Masked Space Grotesk Display Headline */}
              <h1 className="font-display text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-[#111111] sm:text-6xl xl:text-[5rem]">
                <span className="block overflow-hidden py-1">
                  <span className="hero-reveal-line block">Ritik Gautam</span>
                </span>
                <span className="block overflow-hidden py-2">
                  <span className="hero-reveal-line flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="inline-block border-2 border-[#111111] bg-[#CCFF00] px-3.5 py-0.5 text-[#111111] shadow-[6px_6px_0px_#111111]">
                      Gajbhiye
                    </span>
                    <span className="hidden border-2 border-[#111111] bg-[#38BDF8] px-3 py-1 font-mono text-sm font-extrabold tracking-widest text-[#111111] shadow-[4px_4px_0px_#111111] sm:inline-block">
                      AI // SYSTEMS
                    </span>
                  </span>
                </span>
              </h1>

              {/* Role Subtitle */}
              <p className="hero-fade-up inline-block max-w-2xl border-l-4 border-[#FF5C35] bg-[#FFFFFF]/85 px-3.5 py-2 font-mono text-xs leading-relaxed font-bold tracking-wide text-[#111111] uppercase sm:text-sm">
                {IDENTITY.role}
              </p>

              {/* Bio Copy */}
              <p className="hero-fade-up max-w-2xl text-base leading-relaxed font-medium text-[#4A4A54] sm:text-lg">
                {IDENTITY.bio}
              </p>
            </div>

            {/* Tactile Magnetic CTAs */}
            <div
              ref={ctaPlaneRef}
              className="hero-fade-up flex flex-wrap items-center gap-4 pt-2 will-change-transform"
            >
              <MagneticButton
                variant="primary"
                cursorLabel="[INSPECT]"
                onClick={() => scrollTo('#work', -72)}
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 stroke-[2.5]" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                cursorLabel="[COPY]"
                onClick={onCopyEmail}
              >
                <Copy className="h-3.5 w-3.5 text-[#111111]" />
                <span>Copy Email</span>
              </MagneticButton>

              <MagneticButton
                variant="sky"
                href={IDENTITY.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="[INSPECT]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#111111]" />
              </MagneticButton>
            </div>

            {/* Quick Telemetry Meta Row */}
            <div className="hero-fade-up flex flex-wrap items-center gap-x-6 gap-y-2 border-t-2 border-[#111111] pt-5 font-mono text-xs font-bold text-[#111111]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#FF5C35]" />
                <span>{IDENTITY.location}</span>
              </span>
              <span className="inline-flex items-center gap-2 text-[#4A4A54]">
                <span className="h-2 w-2 border border-[#111111] bg-[#CCFF00]" />
                <span>RAG • Local LLMs • Predictive ML</span>
              </span>
            </div>
          </div>

          {/* Right 5 Columns: Floating SaaS KPI Bento Cards (Z-Depth Parallax Planes) */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Top Telemetry Header Bar */}
            <div className="hero-fade-up flex items-center justify-between border-2 border-[#111111] bg-[#FFFFFF] px-4 py-2.5 font-mono text-[11px] font-extrabold text-[#111111] shadow-[4px_4px_0px_#111111]">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 border border-[#111111] bg-[#CCFF00]" />
                SYSTEM TELEMETRY // BENCHMARKS
              </span>
              <span className="border border-[#111111] bg-[#38BDF8] px-2 py-0.5 text-[10px]">
                LIVE METRICS
              </span>
            </div>

            {/* Floating KPI Cards Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {HERO_KPIS.map((kpi, idx) => {
                const style = ACCENT_STYLES[kpi.accent];
                const isWide = idx === 0;
                return (
                  <div
                    key={kpi.id}
                    ref={(el) => {
                      kpiRefs.current[idx] = el;
                    }}
                    data-cursor="[INSPECT]"
                    onClick={() => scrollTo('#work', -72)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        scrollTo('#work', -72);
                      }
                    }}
                    className={`hero-fade-up ${style.cardClass} group flex flex-col justify-between p-5 will-change-transform ${
                      isWide ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 border-2 border-[#111111] px-2.5 py-0.5 font-mono text-[10px] font-extrabold tracking-wider uppercase ${style.pillBg}`}
                      >
                        <span className={`h-1.5 w-1.5 ${style.dot}`} />
                        {kpi.sublabel}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#4A4A54]">
                        KPI // 0{idx + 1}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-3">
                      <span
                        className={`border-2 border-[#111111] px-2.5 py-0.5 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl ${style.valueBg}`}
                      >
                        {kpi.value}
                      </span>
                      <span className="font-mono text-xs font-extrabold text-[#111111]">
                        {kpi.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Academic Institution Bento Card */}
            <div
              ref={eduCardRef}
              data-cursor="[INSPECT]"
              className="hero-fade-up nb-surface-elevated p-5 will-change-transform"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#FFFFFF] text-[#111111] shadow-[2px_2px_0px_#111111]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] font-extrabold tracking-widest text-[#111111] uppercase">
                      {IDENTITY.education.degree} • {IDENTITY.education.graduation}
                    </p>
                    <p className="text-sm leading-snug font-bold text-[#111111]">
                      {IDENTITY.education.institution}
                    </p>
                    <p className="font-mono text-[11px] font-semibold text-[#4A4A54]">
                      {IDENTITY.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
