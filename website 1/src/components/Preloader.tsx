import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

interface PreloaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

export function Preloader({ onRevealStart, onComplete }: PreloaderProps) {
  const { prefersReducedMotion } = useMotionPreferences();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [counter, setCounter] = useState(prefersReducedMotion ? 100 : 0);
  const [done, setDone] = useState(prefersReducedMotion);

  useGSAP(
    () => {
      if (prefersReducedMotion) {
        onRevealStart();
        onComplete();
        return;
      }

      const overlay = overlayRef.current;
      const bar = progressBarRef.current;
      if (!overlay || !bar) return;

      const state = { val: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.to(state, {
        val: 100,
        duration: 0.95,
        ease: 'power2.inOut',
        onUpdate: () => {
          const rounded = Math.round(state.val);
          setCounter(rounded);
          bar.style.transform = `scaleX(${state.val / 100})`;
        },
      })
        .add(() => {
          onRevealStart();
        }, '-=0.05')
        .to(overlay, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.65,
          ease: 'expo.inOut',
        });
    },
    { dependencies: [prefersReducedMotion] }
  );

  if (done) return null;

  const formatted = String(counter).padStart(3, '0');
  const stageLabel =
    counter < 35
      ? 'BOOTING NEURAL WORKSPACE...'
      : counter < 75
        ? 'MOUNTING VECTOR PIPELINES...'
        : 'READY // RITIK GAUTAM GAJBHIYE';

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="bg-architectural-grid fixed inset-0 z-[100] flex flex-col justify-between p-6 text-[#111111] sm:p-10"
      aria-label="Loading portfolio"
      role="status"
    >
      {/* Top Boot Header */}
      <div className="flex items-center justify-between border-b-2 border-[#111111] pb-4 font-mono text-xs font-bold">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-3 w-3 border-2 border-[#111111] bg-[#CCFF00]" />
          <span className="tracking-widest text-[#111111]">RG // RUNTIME v2.7</span>
        </div>
        <span className="hidden border-2 border-[#111111] bg-[#FFFFFF] px-2.5 py-0.5 text-[#111111] shadow-[2px_2px_0px_#111111] sm:inline">
          NAGPUR, IN // B.TECH CSE
        </span>
      </div>

      {/* Center Monospace Counter */}
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 border-2 border-[#111111] bg-[#FFFFFF] p-6 shadow-[8px_8px_0px_#111111] sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2.5">
            <p className="inline-block border-2 border-[#111111] bg-[#38BDF8] px-2.5 py-0.5 font-mono text-[11px] font-extrabold tracking-[0.16em] text-[#111111] uppercase">
              {stageLabel}
            </p>
            <p className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
              Data Science • ML • Generative AI
            </p>
          </div>
          <div className="border-2 border-[#111111] bg-[#CCFF00] px-4 py-1 font-mono text-5xl font-extrabold tracking-tighter text-[#111111] tabular-nums shadow-[4px_4px_0px_#111111] sm:text-7xl">
            {formatted}
          </div>
        </div>

        {/* Neo-Brutalist Progress Frame */}
        <div className="h-5 w-full border-2 border-[#111111] bg-[#F7F5EE] p-0.5 shadow-[4px_4px_0px_#111111]">
          <div
            ref={progressBarRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-[#CCFF00]"
          />
        </div>
      </div>

      {/* Bottom Boot Metadata */}
      <div className="flex items-center justify-between border-t-2 border-[#111111] pt-4 font-mono text-[11px] font-bold text-[#4A4A54]">
        <span>STACK: PYTHON • RAG • LLAMA 3.2 • CHROMADB</span>
        <span className="border-2 border-[#111111] bg-[#FEF08A] px-2 py-0.5 text-[#111111]">
          {formatted}%
        </span>
      </div>
    </div>
  );
}
