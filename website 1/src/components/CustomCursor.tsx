import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

export function CustomCursor() {
  const { isTouchDevice, prefersReducedMotion } = useMotionPreferences();
  const disabled = isTouchDevice || prefersReducedMotion;

  const dotRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);

  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    if (disabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }
    document.body.classList.add('has-custom-cursor');
    return () => {
      document.body.classList.remove('has-custom-cursor');
    };
  }, [disabled]);

  useGSAP(
    () => {
      if (disabled) return;
      const dot = dotRef.current;
      const reticle = reticleRef.current;
      const pill = pillRef.current;
      if (!dot || !reticle || !pill) return;

      gsap.set([dot, reticle, pill], { xPercent: -50, yPercent: -50 });

      const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
      const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });

      const xReticle = gsap.quickTo(reticle, 'x', { duration: 0.28, ease: 'power3.out' });
      const yReticle = gsap.quickTo(reticle, 'y', { duration: 0.28, ease: 'power3.out' });

      const xPill = gsap.quickTo(pill, 'x', { duration: 0.2, ease: 'power3.out' });
      const yPill = gsap.quickTo(pill, 'y', { duration: 0.2, ease: 'power3.out' });

      let rafId = 0;
      let latestX = -100;
      let latestY = -100;

      const renderFrame = () => {
        xDot(latestX);
        yDot(latestY);
        xReticle(latestX);
        yReticle(latestY);
        xPill(latestX);
        yPill(latestY);
        rafId = 0;
      };

      const onPointerMove = (e: MouseEvent) => {
        latestX = e.clientX;
        latestY = e.clientY;
        if (!isVisibleRef.current) {
          isVisibleRef.current = true;
          setIsVisible(true);
          gsap.set([dot, reticle, pill], { x: latestX, y: latestY });
        }
        if (!rafId) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      const onMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;
        const interactive = target.closest<HTMLElement>('[data-cursor]');
        if (interactive) {
          const raw = interactive.getAttribute('data-cursor')?.trim();
          setCursorLabel(raw || '[INSPECT]');
          return;
        }
        const clickable = target.closest('a, button, [role="button"]');
        if (clickable) {
          setCursorLabel('[INSPECT]');
        } else {
          setCursorLabel(null);
        }
      };

      const onMouseOut = (e: MouseEvent) => {
        if (!e.relatedTarget) {
          isVisibleRef.current = false;
          setIsVisible(false);
          setCursorLabel(null);
        }
      };

      const onMouseDown = () => setIsPressed(true);
      const onMouseUp = () => setIsPressed(false);

      window.addEventListener('mousemove', onPointerMove, { passive: true });
      document.addEventListener('mouseover', onMouseOver, true);
      document.addEventListener('mouseout', onMouseOut, true);
      window.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mouseup', onMouseUp);

      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onPointerMove);
        document.removeEventListener('mouseover', onMouseOver, true);
        document.removeEventListener('mouseout', onMouseOut, true);
        window.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mouseup', onMouseUp);
      };
    },
    { dependencies: [disabled] }
  );

  if (disabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* 8px Crisp Square Center Pointer */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-2 w-2 border-[1.5px] border-[#111111] bg-[#CCFF00] transition-opacity duration-150 will-change-transform ${
          isVisible && !hasLabel ? 'opacity-100' : 'opacity-0'
        } ${isPressed ? 'scale-75 bg-[#FF5C35]' : 'scale-100'}`}
      />

      {/* 38px Lagging Geometric Reticle Ring */}
      <div
        ref={reticleRef}
        className={`fixed top-0 left-0 flex h-[38px] w-[38px] items-center justify-center border-2 border-[#111111] bg-[#CCFF00]/15 transition-[opacity,transform] duration-150 will-change-transform ${
          isVisible && !hasLabel ? 'opacity-100' : 'opacity-0 scale-50'
        } ${isPressed ? 'scale-90 bg-[#FF5C35]/20' : ''}`}
      >
        <span className="absolute -top-[3px] -left-[3px] h-2 w-2 border-t-2 border-l-2 border-[#111111] bg-[#CCFF00]" />
        <span className="absolute -top-[3px] -right-[3px] h-2 w-2 border-t-2 border-r-2 border-[#111111] bg-[#CCFF00]" />
        <span className="absolute -bottom-[3px] -left-[3px] h-2 w-2 border-b-2 border-l-2 border-[#111111] bg-[#CCFF00]" />
        <span className="absolute -right-[3px] -bottom-[3px] h-2 w-2 border-r-2 border-b-2 border-[#111111] bg-[#CCFF00]" />
      </div>

      {/* High-Contrast Neo-Brutalist Pill Tag on Interactive Hover */}
      <div
        ref={pillRef}
        className={`fixed top-0 left-0 flex items-center gap-1.5 border-2 border-[#111111] bg-[#CCFF00] px-2.5 py-1 font-mono text-[11px] font-extrabold tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111] transition-[opacity,transform] duration-150 will-change-transform ${
          isVisible && hasLabel ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        } ${isPressed ? 'translate-x-[1px] translate-y-[1px] scale-95' : ''}`}
      >
        <span className="h-1.5 w-1.5 bg-[#111111]" />
        <span>{cursorLabel ?? '[INSPECT]'}</span>
      </div>
    </div>
  );
}
