import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, Cpu, Database, Scale, Sparkles } from 'lucide-react';
import { HERO_TELEMETRY_CARDS, PORTFOLIO_IDENTITY } from '../data/portfolioData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { MagneticButton } from './MagneticButton';
import { SpatialGrid } from './SpatialGrid';

interface SpatialHeroProps {
  isReady: boolean;
  onExploreWork: () => void;
  onJumpContact: () => void;
}

export function SpatialHero({ isReady, onExploreWork, onJumpContact }: SpatialHeroProps) {
  const { isTouchDevice, prefersReducedMotion } = useMotionCapabilities();
  const disableParallax = isTouchDevice || prefersReducedMotion;

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const titlePlaneRef = useRef<HTMLDivElement | null>(null);
  const ctaPlaneRef = useRef<HTMLDivElement | null>(null);
  const cardPlaneRefs = useRef<Array<HTMLDivElement | null>>([]);
  const ptrReadoutRef = useRef<HTMLSpanElement | null>(null);

  // Staggered masked hero reveal triggered when preloader wipes open
  useGSAP(
    () => {
      if (!isReady) return;

      if (prefersReducedMotion) {
        gsap.set('.hero-reveal-line, .hero-fade-in, .hero-telemetry-card', {
          yPercent: 0,
          y: 0,
          opacity: 1,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-reveal-line',
        { yPercent: 105 },
        { yPercent: 0, duration: 1.0, stagger: 0.1 },
      )
        .fromTo(
          '.hero-fade-in',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 },
          '-=0.55',
        )
        .fromTo(
          '.hero-telemetry-card',
          { y: 36, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.1 },
          '-=0.65',
        );
    },
    { scope: sectionRef, dependencies: [isReady, prefersReducedMotion] },
  );

  // Spatial Z-Depth 3D Parallax driven by normalized cursor coordinates (-1 to +1)
  useGSAP(
    () => {
      if (disableParallax) return;

      const section = sectionRef.current;
      const stage = stageRef.current;
      const titlePlane = titlePlaneRef.current;
      const ctaPlane = ctaPlaneRef.current;
      if (!section || !stage || !titlePlane || !ctaPlane) return;

      gsap.set(titlePlane, { z: 22, force3D: true });
      gsap.set(ctaPlane, { z: 34, force3D: true });

      const qStageRX = gsap.quickTo(stage, 'rotateX', { duration: 0.65, ease: 'power3.out' });
      const qStageRY = gsap.quickTo(stage, 'rotateY', { duration: 0.65, ease: 'power3.out' });

      const qTitleX = gsap.quickTo(titlePlane, 'x', { duration: 0.6, ease: 'power3.out' });
      const qTitleY = gsap.quickTo(titlePlane, 'y', { duration: 0.6, ease: 'power3.out' });

      const qCtaX = gsap.quickTo(ctaPlane, 'x', { duration: 0.55, ease: 'power3.out' });
      const qCtaY = gsap.quickTo(ctaPlane, 'y', { duration: 0.55, ease: 'power3.out' });

      const cardSetters = cardPlaneRefs.current.map((cardEl, idx) => {
        if (!cardEl) return null;
        const depth = HERO_TELEMETRY_CARDS[idx]?.depth ?? 1;
        gsap.set(cardEl, { z: 16 + depth * 22, force3D: true });
        return {
          x: gsap.quickTo(cardEl, 'x', { duration: 0.58, ease: 'power3.out' }),
          y: gsap.quickTo(cardEl, 'y', { duration: 0.58, ease: 'power3.out' }),
          rX: gsap.quickTo(cardEl, 'rotateX', { duration: 0.62, ease: 'power3.out' }),
          rY: gsap.quickTo(cardEl, 'rotateY', { duration: 0.62, ease: 'power3.out' }),
        };
      });

      const target = { nx: 0, ny: 0 };
      const current = { nx: 0, ny: 0 };
      let rafId = 0;

      const tick = () => {
        current.nx += (target.nx - current.nx) * 0.14;
        current.ny += (target.ny - current.ny) * 0.14;

        qStageRY(current.nx * 5.2);
        qStageRX(-current.ny * 4.0);

        qTitleX(current.nx * -14);
        qTitleY(current.ny * -10);

        qCtaX(current.nx * 10);
        qCtaY(current.ny * 7);

        cardSetters.forEach((setter, idx) => {
          if (!setter) return;
          const depth = HERO_TELEMETRY_CARDS[idx]?.depth ?? 1;
          setter.x(current.nx * 20 * depth);
          setter.y(current.ny * 15 * depth);
          setter.rY(current.nx * 6 * depth);
          setter.rX(-current.ny * 5 * depth);
        });

        if (ptrReadoutRef.current) {
          const sx = (current.nx >= 0 ? '+' : '') + current.nx.toFixed(2);
          const sy = (current.ny >= 0 ? '+' : '') + current.ny.toFixed(2);
          ptrReadoutRef.current.textContent = `VEC_PTR: [ ${sx}, ${sy} ] // Z-DEPTH ACTIVE`;
        }

        rafId = window.requestAnimationFrame(tick);
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
        target.nx = gsap.utils.clamp(-1, 1, nx);
        target.ny = gsap.utils.clamp(-1, 1, ny);
      };

      const onPointerLeave = () => {
        target.nx = 0;
        target.ny = 0;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);
      rafId = window.requestAnimationFrame(tick);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('mouseleave', onPointerLeave);
      };
    },
    { scope: sectionRef, dependencies: [disableParallax] },
  );

  const cardIcons = [Database, Scale, Cpu];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#09090B] pt-28 pb-8 sm:pt-32"
    >
      {/* Interactive Embedding Space Canvas */}
      <SpatialGrid />

      {/* Subtle atmospheric corner vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.08),transparent_48%),radial-gradient(ellipse_at_bottom_left,rgba(204,255,0,0.06),transparent_44%)]"
      />

      {/* Spatial 3D Perspective Stage */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 sm:px-8"
        style={{ perspective: '1200px' }}
      >
        <div
          ref={stageRef}
          style={{ transformStyle: 'preserve-3d' }}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Plane: Identity, Masked Display Headline, Bio & CTAs */}
          <div className="flex flex-col gap-7 lg:col-span-7">
            <div className="hero-fade-in flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-sm border border-[#CCFF00]/35 bg-[#CCFF00]/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.16em] text-[#CCFF00]">
                <Sparkles className="h-3.5 w-3.5" />
                AI / DATA SCIENCE SPATIAL LAB
              </span>
              <span className="rounded-sm border border-white/[0.08] bg-[#121215]/90 px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-[#38BDF8]">
                {PORTFOLIO_IDENTITY.shortEducation}
              </span>
            </div>

            {/* Display Title Plane */}
            <div ref={titlePlaneRef} className="will-change-transform">
              <h1 className="font-display text-[clamp(2.85rem,7.2vw,6.25rem)] leading-[0.94] font-bold tracking-[-0.035em] text-[#F4F4F5] uppercase">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-reveal-line block">RITIK GAUTAM</span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span className="hero-reveal-line flex flex-wrap items-baseline gap-x-4">
                    <span className="text-[#CCFF00]">GAJBHIYE</span>
                    <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#38BDF8] sm:text-sm">
                      // CSE &apos;27
                    </span>
                  </span>
                </span>
              </h1>
            </div>

            <div className="hero-fade-in max-w-2xl space-y-4">
              <p className="font-mono text-xs leading-relaxed tracking-[0.08em] text-[#38BDF8] uppercase sm:text-[13px]">
                {PORTFOLIO_IDENTITY.role}
              </p>
              <p className="max-w-xl text-base leading-relaxed text-[#F4F4F5]/75 sm:text-lg">
                {PORTFOLIO_IDENTITY.bio}
              </p>
            </div>

            {/* Primary Magnetic CTA Plane */}
            <div
              ref={ctaPlaneRef}
              className="hero-fade-in flex flex-wrap items-center gap-4 pt-2 will-change-transform"
            >
              <MagneticButton
                onClick={onExploreWork}
                cursorLabel="[CASE STUDY]"
                className="group relative overflow-hidden rounded-sm border border-[#CCFF00] bg-[#CCFF00] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#09090B] uppercase transition-shadow hover:shadow-[0_0_28px_rgba(204,255,0,0.3)]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={onJumpContact}
                cursorLabel="[CONNECT]"
                className="rounded-sm border border-white/[0.14] bg-[#121215]/90 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-[#F4F4F5] uppercase backdrop-blur-sm transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
              >
                <span>Initialize Contact</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Plane: Floating Z-Depth Telemetry Cards */}
          <div className="relative flex flex-col gap-4 lg:col-span-5 lg:pl-6">
            <div className="hero-fade-in mb-1 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#F4F4F5]/45">
              <span>LIVE SYSTEM TELEMETRY</span>
              <span className="text-[#CCFF00]">3 ACTIVE NODES</span>
            </div>

            {HERO_TELEMETRY_CARDS.map((card, index) => {
              const Icon = cardIcons[index] ?? Cpu;
              const isLime = card.accent === 'lime';
              const staggerOffsetClass =
                index === 1 ? 'lg:-translate-x-6' : index === 2 ? 'lg:translate-x-3' : '';

              return (
                <div
                  key={card.id}
                  ref={(el) => {
                    cardPlaneRefs.current[index] = el;
                  }}
                  data-cursor="[INSPECT]"
                  className={`hero-telemetry-card group relative overflow-hidden rounded-sm border border-white/[0.08] bg-[#121215]/88 p-5 backdrop-blur-md transition-colors hover:border-white/[0.2] will-change-transform ${staggerOffsetClass}`}
                >
                  {/* Top accent rail */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[1px] ${
                      isLime
                        ? 'bg-gradient-to-r from-[#CCFF00]/80 via-[#CCFF00]/20 to-transparent'
                        : 'bg-gradient-to-r from-[#38BDF8]/80 via-[#38BDF8]/20 to-transparent'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#F4F4F5]/50">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isLime ? 'bg-[#CCFF00]' : 'bg-[#38BDF8]'
                          }`}
                        />
                        <span>{card.coordinate}</span>
                      </div>
                      <h2 className="font-display text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                        {card.value}
                      </h2>
                      <p className="font-mono text-xs text-[#F4F4F5]/60">{card.sublabel}</p>
                    </div>

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border ${
                        isLime
                          ? 'border-[#CCFF00]/30 bg-[#CCFF00]/10 text-[#CCFF00]'
                          : 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="hero-fade-in mt-1 flex items-center justify-between rounded-sm border border-white/[0.06] bg-[#09090B]/70 px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-[#F4F4F5]/50">
              <span>NAGPUR, MAHARASHTRA, INDIA</span>
              <span className="text-[#38BDF8]">STATUS: BUILDING</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom Telemetry Rail */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-4 pt-4 font-mono text-[11px] tracking-[0.16em] text-[#F4F4F5]/50 sm:px-8">
        <span ref={ptrReadoutRef} className="text-[#38BDF8]">
          {disableParallax
            ? 'SPATIAL MODE: ACCESSIBLE STATIC PLANE'
            : 'VEC_PTR: [ +0.00, +0.00 ] // Z-DEPTH ACTIVE'}
        </span>

        <button
          type="button"
          onClick={onExploreWork}
          data-cursor="[INSPECT]"
          className="inline-flex items-center gap-2 text-[#F4F4F5]/70 transition-colors hover:text-[#CCFF00]"
        >
          <span>SCROLL TO ENTER 01 // SELECTED WORK</span>
          <span className="inline-block h-3 w-[1px] bg-[#CCFF00]" />
        </button>
      </div>
    </section>
  );
}
