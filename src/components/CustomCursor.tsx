import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

export function CustomCursor() {
  const { isTouchDevice, prefersReducedMotion } = useMotionCapabilities();
  const isDisabled = isTouchDevice || prefersReducedMotion;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const activeLabelRef = useRef<string | null>(null);
  const visibleRef = useRef(false);

  useGSAP(
    () => {
      if (isDisabled) {
        document.documentElement.classList.remove('has-custom-cursor');
        return;
      }

      document.documentElement.classList.add('has-custom-cursor');

      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

      const quickDotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
      const quickDotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
      const quickRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
      const quickRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

      const targetPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      const ringPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      let rafId = 0;

      const tick = () => {
        ringPos.x += (targetPos.x - ringPos.x) * 0.22;
        ringPos.y += (targetPos.y - ringPos.y) * 0.22;
        quickRingX(ringPos.x);
        quickRingY(ringPos.y);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);

      const resolveCursorTarget = (el: EventTarget | null): string | null => {
        if (!(el instanceof Element)) return null;
        const tagged = el.closest('[data-cursor]');
        return tagged ? tagged.getAttribute('data-cursor') : null;
      };

      const setBadgeState = (nextLabel: string | null) => {
        if (activeLabelRef.current === nextLabel) return;
        activeLabelRef.current = nextLabel;
        setCursorLabel(nextLabel);

        if (nextLabel) {
          gsap.to(dot, { scale: 0, opacity: 0, duration: 0.18, ease: 'power2.out' });
        } else {
          gsap.to(dot, {
            scale: 1,
            opacity: visibleRef.current ? 1 : 0,
            duration: 0.2,
            ease: 'power2.out',
          });
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        targetPos.x = e.clientX;
        targetPos.y = e.clientY;
        quickDotX(e.clientX);
        quickDotY(e.clientY);

        if (!visibleRef.current) {
          visibleRef.current = true;
          ringPos.x = e.clientX;
          ringPos.y = e.clientY;
          gsap.set(ring, { x: e.clientX, y: e.clientY });
          gsap.to(ring, { opacity: 1, duration: 0.25, ease: 'power2.out' });
          if (!activeLabelRef.current) {
            gsap.to(dot, { opacity: 1, duration: 0.2, ease: 'power2.out' });
          }
        }

        setBadgeState(resolveCursorTarget(e.target));
      };

      const onPointerDown = () => {
        gsap.to(ring, { scale: 0.88, duration: 0.15, ease: 'power2.out' });
        if (!activeLabelRef.current) {
          gsap.to(dot, { scale: 1.45, duration: 0.15, ease: 'power2.out' });
        }
      };

      const onPointerUp = () => {
        gsap.to(ring, { scale: 1, duration: 0.25, ease: 'elastic.out(1, 0.5)' });
        if (!activeLabelRef.current) {
          gsap.to(dot, { scale: 1, duration: 0.2, ease: 'power2.out' });
        }
      };

      const onMouseLeave = () => {
        visibleRef.current = false;
        setBadgeState(null);
        gsap.to([dot, ring], { opacity: 0, duration: 0.2, ease: 'power2.out' });
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        document.removeEventListener('mouseleave', onMouseLeave);
        document.documentElement.classList.remove('has-custom-cursor');
      };
    },
    { scope: containerRef, dependencies: [isDisabled] },
  );

  useGSAP(
    () => {
      if (isDisabled) return;
      const ring = ringRef.current;
      const label = labelRef.current;
      if (!ring) return;

      if (cursorLabel) {
        const targetWidth = Math.max(96, cursorLabel.length * 8.2 + 28);
        gsap.to(ring, {
          width: targetWidth,
          height: 30,
          borderRadius: 9999,
          backgroundColor: '#F4F4F5',
          borderColor: '#F4F4F5',
          duration: 0.28,
          ease: 'power3.out',
        });
        if (label) {
          gsap.fromTo(
            label,
            { opacity: 0, scale: 0.88 },
            { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out' },
          );
        }
      } else {
        gsap.to(ring, {
          width: 36,
          height: 36,
          borderRadius: 9999,
          backgroundColor: 'transparent',
          borderColor: 'rgba(244, 244, 245, 0.9)',
          duration: 0.28,
          ease: 'power3.out',
        });
      }
    },
    { scope: containerRef, dependencies: [cursorLabel, isDisabled] },
  );

  if (isDisabled) return null;

  return (
    <div ref={containerRef} aria-hidden="true">
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[99] flex h-[36px] w-[36px] items-center justify-center rounded-full border border-[#F4F4F5]/90 mix-blend-difference will-change-transform"
      >
        {cursorLabel && (
          <span
            ref={labelRef}
            className="font-mono text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#09090B] uppercase select-none"
          >
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-[6px] w-[6px] rounded-full bg-[#F4F4F5] mix-blend-difference will-change-transform"
      />
    </div>
  );
}
