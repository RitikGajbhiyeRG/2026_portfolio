import { useRef } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity } from 'lucide-react';
import {
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

interface SkillsSectionProps {
  scrollVelocityRef: RefObject<number>;
}

export function SkillsSection({ scrollVelocityRef }: SkillsSectionProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowOneRef = useRef<HTMLDivElement | null>(null);
  const rowTwoRef = useRef<HTMLDivElement | null>(null);
  const telemetryRef = useRef<HTMLSpanElement | null>(null);

  // Velocity-reactive dual-row infinite marquee driven by Lenis scroll velocity
  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const rowOne = rowOneRef.current;
      const rowTwo = rowTwoRef.current;
      if (!rowOne || !rowTwo) return;

      let xOne = 0;
      let xTwo = -50;
      let direction = 1;
      let smoothedBoost = 0;

      const tick = (_time: number, deltaTime: number) => {
        const dt = Math.min(deltaTime, 50) / 16.6667;
        const rawVelocity = scrollVelocityRef.current ?? 0;

        if (Math.abs(rawVelocity) > 0.15) {
          direction = rawVelocity > 0 ? 1 : -1;
        }

        const targetBoost = Math.min(Math.abs(rawVelocity) * 0.042, 0.85);
        smoothedBoost += (targetBoost - smoothedBoost) * 0.12;

        const step = (0.042 + smoothedBoost) * dt;

        xOne -= step * direction;
        xTwo += step * direction;

        // Seamless modulo wrap within [-50, 0]
        if (xOne <= -50) xOne += 50;
        if (xOne > 0) xOne -= 50;

        if (xTwo >= 0) xTwo -= 50;
        if (xTwo < -50) xTwo += 50;

        gsap.set(rowOne, { xPercent: xOne });
        gsap.set(rowTwo, { xPercent: xTwo });

        if (telemetryRef.current) {
          const dirLabel = direction > 0 ? 'FWD →' : '← REV';
          telemetryRef.current.textContent = `SCROLL_VEL: ${Math.abs(rawVelocity).toFixed(1).padStart(4, '0')} // DIR: ${dirLabel}`;
        }
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion, scrollVelocityRef] },
  );

  // Entrance stagger for categorized skill matrix cards
  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '.skill-matrix-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skill-matrix-grid',
            start: 'top 84%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#09090B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#CCFF00]">
              03 // TECH MATRIX
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl">
              Technical Stack &amp; Tooling
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-sm border border-white/[0.08] bg-[#121215] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] text-[#38BDF8]">
            <Activity className="h-3.5 w-3.5 text-[#CCFF00]" />
            <span ref={telemetryRef}>
              {prefersReducedMotion
                ? 'MARQUEE: REDUCED MOTION STATIC'
                : 'SCROLL_VEL: 00.0 // DIR: FWD →'}
            </span>
          </div>
        </div>
      </div>

      {/* Velocity-Reactive Dual-Row Infinite Marquee */}
      <div
        aria-label="Velocity reactive technical stack ticker"
        className="mt-10 space-y-3 border-y border-white/[0.08] bg-[#121215]/70 py-5"
      >
        {prefersReducedMotion ? (
          <div className="mx-auto flex max-w-[1440px] flex-wrap gap-2 px-4 sm:px-8">
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_TWO].map((item) => (
              <span
                key={item}
                className="rounded-sm border border-white/[0.1] bg-[#09090B] px-3 py-1.5 font-mono text-xs text-[#F4F4F5]/80"
              >
                {item}
              </span>
            ))}
          </div>
        ) : (
          <>
            {/* Row 1 */}
            <div className="overflow-hidden">
              <div ref={rowOneRef} className="flex w-max flex-nowrap will-change-transform">
                {[0, 1].map((dupIdx) => (
                  <div key={dupIdx} className="flex shrink-0 items-center gap-3 pr-3">
                    {MARQUEE_ROW_ONE.map((skill) => (
                      <span
                        key={`${dupIdx}-${skill}`}
                        data-cursor="[INSPECT]"
                        className="inline-flex items-center gap-3 rounded-sm border border-white/[0.08] bg-[#09090B] px-4 py-2 font-mono text-xs tracking-[0.1em] whitespace-nowrap text-[#F4F4F5] uppercase"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#CCFF00]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 (Opposite Direction) */}
            <div className="overflow-hidden">
              <div ref={rowTwoRef} className="flex w-max flex-nowrap will-change-transform">
                {[0, 1].map((dupIdx) => (
                  <div key={dupIdx} className="flex shrink-0 items-center gap-3 pr-3">
                    {MARQUEE_ROW_TWO.map((skill) => (
                      <span
                        key={`${dupIdx}-${skill}`}
                        data-cursor="[INSPECT]"
                        className="inline-flex items-center gap-3 rounded-sm border border-white/[0.08] bg-[#09090B] px-4 py-2 font-mono text-xs tracking-[0.1em] whitespace-nowrap text-[#38BDF8] uppercase"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Categorized Technical Skills Matrix */}
      <div className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-8">
        <div className="skill-matrix-grid grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => {
            const isLime = category.accent === 'lime';
            return (
              <div
                key={category.title}
                data-cursor="[INSPECT]"
                className="skill-matrix-card group relative flex flex-col justify-between overflow-hidden rounded-sm border border-white/[0.08] bg-[#121215] p-6 transition-colors duration-300 hover:border-white/[0.22]"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[1.5px] ${
                    isLime
                      ? 'bg-gradient-to-r from-[#CCFF00] to-transparent'
                      : 'bg-gradient-to-r from-[#38BDF8] to-transparent'
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                    <span className={isLime ? 'text-[#CCFF00]' : 'text-[#38BDF8]'}>
                      CAT.{category.index}
                    </span>
                    <span className="text-[#F4F4F5]/45">{category.items.length} NODES</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F4F5]">
                    {category.title}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#F4F4F5]/50">
                    {category.subtitle}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm border border-white/[0.08] bg-[#09090B] px-2.5 py-1.5 font-mono text-[11px] text-[#F4F4F5]/85 transition-colors group-hover:border-white/[0.15]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[10px] tracking-[0.16em] text-[#F4F4F5]/40">
                  <span>PRODUCTION READY</span>
                  <span className={isLime ? 'text-[#CCFF00]' : 'text-[#38BDF8]'}>● ONLINE</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
