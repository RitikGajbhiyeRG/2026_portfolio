import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { LenisContext } from './lenisStore';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LenisProvider({ children }: { children: ReactNode }) {
  const { prefersReducedMotion } = useMotionPreferences();
  const lenisRef = useRef<Lenis | null>(null);
  const velocityRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      velocityRef.current = 0;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    const handleScroll = (instance: Lenis) => {
      velocityRef.current = instance.velocity;
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleScroll);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
      velocityRef.current = 0;
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -72) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset, duration: 1.1 });
        return;
      }

      if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: 'auto' });
        }
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' });
      } else if (target instanceof HTMLElement) {
        const top = target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: 'auto' });
      }
    },
    []
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <LenisContext.Provider value={{ velocityRef, scrollTo, stop, start }}>
      {children}
    </LenisContext.Provider>
  );
}
