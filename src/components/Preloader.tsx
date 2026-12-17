import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);
  const [isDone, setIsDone] = useState(prefersReducedMotion);

  useGSAP(
    () => {
      if (prefersReducedMotion) {
        onComplete();
        return;
      }

      const container = containerRef.current;
      const bar = progressBarRef.current;
      const counterEl = counterRef.current;
      const statusEl = statusRef.current;
      if (!container || !bar || !counterEl || !statusEl) return;

      const state = { progress: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          setIsDone(true);
        },
      });

      tl.to(state, {
        progress: 100,
        duration: 1.15,
        ease: 'power2.inOut',
        onUpdate: () => {
          const val = Math.round(state.progress);
          counterEl.textContent = String(val).padStart(3, '0');
          if (val < 35) {
            statusEl.textContent = 'INITIALIZING NEURAL VECTOR SPACE...';
          } else if (val < 75) {
            statusEl.textContent = 'INDEXING 300K+ SEMANTIC EMBEDDINGS...';
          } else if (val < 100) {
            statusEl.textContent = 'CALIBRATING SPATIAL TELEMETRY...';
          } else {
            statusEl.textContent = 'SYSTEM READY // NAGPUR SPATIAL LAB';
          }
        },
      })
        .to(
          bar,
          {
            scaleX: 1,
            duration: 1.15,
            ease: 'power2.inOut',
          },
          0,
        )
        .to(
          container,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.72,
            ease: 'power4.inOut',
            onStart: () => {
              onComplete();
            },
          },
          '+=0.08',
        );
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] },
  );

  if (isDone) return null;

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#09090B] px-6 py-8 sm:px-12"
      aria-label="Loading Spatial Portfolio"
      role="status"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono text-[11px] tracking-[0.18em] text-[#F4F4F5]/60">
        <span className="flex items-center gap-2 text-[#CCFF00]">
          <span className="h-2 w-2 rounded-full bg-[#CCFF00]" />
          {PORTFOLIO_IDENTITY.monogram}
        </span>
        <span className="hidden sm:inline">{PORTFOLIO_IDENTITY.coordinates}</span>
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
              BOOT SEQUENCE // AI &amp; DATA SCIENCE LAB
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {PORTFOLIO_IDENTITY.name}
            </h2>
          </div>

          <div className="flex items-baseline gap-1 font-mono leading-none">
            <span
              ref={counterRef}
              className="text-5xl font-bold tracking-tighter text-[#CCFF00] tabular-nums sm:text-7xl"
            >
              000
            </span>
            <span className="text-sm text-[#F4F4F5]/45">%</span>
          </div>
        </div>

        <div className="relative h-[2px] w-full overflow-hidden bg-white/[0.08]">
          <div
            ref={progressBarRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#38BDF8] via-[#CCFF00] to-[#CCFF00]"
          />
        </div>

        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#F4F4F5]/55">
          <span ref={statusRef}>INITIALIZING NEURAL VECTOR SPACE...</span>
          <span className="text-[#38BDF8]">LENIS + GSAP // GPU</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[10px] tracking-[0.2em] text-[#F4F4F5]/40">
        <span>RAG • LOCAL LLM • PREDICTIVE ML</span>
        <span>TGPCET CSE &apos;27</span>
      </div>
    </div>
  );
}
