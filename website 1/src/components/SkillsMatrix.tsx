import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Cpu, SlidersHorizontal } from 'lucide-react';
import {
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { useLenisScroll } from '../context/lenisStore';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CAT_ACCENT = {
  lime: {
    cardClass: 'nb-card',
    headerBg: 'bg-[#CCFF00] text-[#111111]',
    dot: 'bg-[#CCFF00]',
    pillHover: 'hover:bg-[#CCFF00]',
  },
  sky: {
    cardClass: 'nb-card nb-card-sky',
    headerBg: 'bg-[#38BDF8] text-[#111111]',
    dot: 'bg-[#38BDF8]',
    pillHover: 'hover:bg-[#38BDF8]',
  },
  coral: {
    cardClass: 'nb-card nb-card-coral',
    headerBg: 'bg-[#FF5C35] text-[#FFFFFF]',
    dot: 'bg-[#FF5C35]',
    pillHover: 'hover:bg-[#FFE4DC]',
  },
} as const;

export function SkillsMatrix() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowOneRef = useRef<HTMLDivElement | null>(null);
  const rowTwoRef = useRef<HTMLDivElement | null>(null);
  const dragBoostRef = useRef<number>(0);

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const { velocityRef } = useLenisScroll();
  const { prefersReducedMotion } = useMotionPreferences();

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeFilter]);

  // Dual-row velocity-reactive Neo-Brutalist ticker driven by Lenis scroll velocity
  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const rowOne = rowOneRef.current;
      const rowTwo = rowTwoRef.current;
      if (!rowOne || !rowTwo) return;

      let x1 = 0;
      let x2 = -50;
      let direction = 1;
      let smoothVelocity = 0;

      const tick = (_time: number, deltaTime: number) => {
        const dt = Math.min(deltaTime, 50) / 16.6667;
        const rawVel = velocityRef.current + dragBoostRef.current;
        dragBoostRef.current *= 0.9;

        // Smoothly interpolate velocity so ticker accelerates & reverses cleanly
        smoothVelocity += (rawVel - smoothVelocity) * 0.12;

        if (Math.abs(smoothVelocity) > 0.35) {
          direction = smoothVelocity >= 0 ? 1 : -1;
        }

        const speedMultiplier = 1 + Math.min(Math.abs(smoothVelocity) * 0.18, 6.5);
        const step = 0.042 * speedMultiplier * dt * direction;

        x1 -= step;
        x2 += step * 0.92;

        // Seamless wrap within [-50%, 0%] since each track renders 2 identical halves
        if (x1 <= -50) x1 += 50;
        if (x1 > 0) x1 -= 50;

        if (x2 >= 0) x2 -= 50;
        if (x2 < -50) x2 += 50;

        rowOne.style.transform = `translate3d(${x1}%, 0, 0)`;
        rowTwo.style.transform = `translate3d(${x2}%, 0, 0)`;
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
      };
    },
    { dependencies: [prefersReducedMotion] }
  );

  // Subtle bento reveal
  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;
      const cards = gsap.utils.toArray<HTMLElement>('.skill-bento-card', sectionRef.current);
      gsap.from(cards, {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const pointerDrag = useRef({ down: false, lastX: 0 });

  const onMarqueePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDrag.current = { down: true, lastX: e.clientX };
  };

  const onMarqueePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDrag.current.down) return;
    const dx = pointerDrag.current.lastX - e.clientX;
    pointerDrag.current.lastX = e.clientX;
    dragBoostRef.current += dx * 0.45;
  };

  const onMarqueePointerUp = () => {
    pointerDrag.current.down = false;
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden border-b-2 border-[#111111] bg-[#EFECE2] py-20 lg:py-28"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-5 border-b-2 border-[#111111] pb-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#FF5C35] px-3 py-1 font-mono text-xs font-extrabold tracking-widest text-[#FFFFFF] shadow-[3px_3px_0px_#111111]">
              <Cpu className="h-3.5 w-3.5" />
              <span>03 // TECH MATRIX</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Production Stack &amp; AI Tooling
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold text-[#111111]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF5C35]" />
              FILTER:
            </span>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              data-cursor="[INSPECT]"
              className={`border-2 border-[#111111] px-3 py-1.5 font-mono text-[11px] font-extrabold tracking-wider uppercase transition-all ${
                activeFilter === 'all'
                  ? 'bg-[#CCFF00] text-[#111111] shadow-[3px_3px_0px_#111111]'
                  : 'bg-[#FFFFFF] text-[#4A4A54] hover:bg-[#FEF08A] hover:text-[#111111]'
              }`}
            >
              All ({SKILL_CATEGORIES.reduce((sum, c) => sum + c.skills.length, 0)})
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.id)}
                data-cursor="[INSPECT]"
                className={`border-2 border-[#111111] px-3 py-1.5 font-mono text-[11px] font-extrabold tracking-wider uppercase transition-all ${
                  activeFilter === cat.id
                    ? 'bg-[#CCFF00] text-[#111111] shadow-[3px_3px_0px_#111111]'
                    : 'bg-[#FFFFFF] text-[#4A4A54] hover:bg-[#FEF08A] hover:text-[#111111]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dual-Row Velocity-Reactive Light Neo-Brutalist Ticker Strip */}
      <div
        data-cursor="[DRAG]"
        onPointerDown={onMarqueePointerDown}
        onPointerMove={onMarqueePointerMove}
        onPointerUp={onMarqueePointerUp}
        onPointerLeave={onMarqueePointerUp}
        className="mb-14 space-y-2.5 select-none"
      >
        {/* Row 1: Electric Acid Lime High-Contrast Ticker */}
        <div className="overflow-hidden border-y-2 border-[#111111] bg-[#CCFF00] py-3.5 text-[#111111]">
          <div
            ref={rowOneRef}
            className="flex w-max items-center will-change-transform"
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {MARQUEE_ROW_ONE.map((skill) => (
                  <span
                    key={`${dup}-${skill}`}
                    className="inline-flex items-center gap-5 px-4 font-mono text-sm font-extrabold tracking-widest uppercase sm:text-base"
                  >
                    <span>{skill}</span>
                    <span className="h-2.5 w-2.5 border border-[#111111] bg-[#FFFFFF]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Crisp White Neo-Brutalist Telemetry Ticker (Counter-Directional) */}
        <div className="overflow-hidden border-y-2 border-[#111111] bg-[#FFFFFF] py-3.5 text-[#111111]">
          <div
            ref={rowTwoRef}
            className="flex w-max items-center will-change-transform"
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {MARQUEE_ROW_TWO.map((skill, idx) => (
                  <span
                    key={`${dup}-${skill}`}
                    className="inline-flex items-center gap-5 px-4 font-mono text-sm font-extrabold tracking-widest uppercase sm:text-base"
                  >
                    <span>{skill}</span>
                    <span
                      className={`h-2.5 w-2.5 border border-[#111111] ${
                        idx % 2 === 0 ? 'bg-[#38BDF8]' : 'bg-[#FF5C35]'
                      }`}
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categorized Technical Skills Bento Matrix */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category) => {
            const style = CAT_ACCENT[category.accent];
            return (
              <div
                key={category.id}
                data-cursor="[INSPECT]"
                className={`skill-bento-card ${style.cardClass} flex flex-col justify-between p-6 sm:p-7`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`border-2 border-[#111111] px-2.5 py-0.5 font-mono text-xs font-extrabold tracking-widest ${style.headerBg}`}
                    >
                      {category.code}
                    </span>
                    <span className="border-2 border-[#111111] bg-[#F7F5EE] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#111111]">
                      {category.skills.length} MODULES
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#111111]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#4A4A54]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t-2 border-[#111111] pt-5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-2 border-2 border-[#111111] bg-[#F7F5EE] px-3 py-1.5 font-mono text-xs font-bold text-[#111111] shadow-[2px_2px_0px_#111111] transition-colors ${style.pillHover}`}
                    >
                      <span className={`h-2 w-2 border border-[#111111] ${style.dot}`} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
