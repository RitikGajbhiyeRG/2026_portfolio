import { useEffect, useState } from 'react';

export interface MotionPreferences {
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
}

export function useMotionPreferences(): MotionPreferences {
  const [prefs, setPrefs] = useState<MotionPreferences>(() => {
    if (typeof window === 'undefined') {
      return { isTouchDevice: false, prefersReducedMotion: false };
    }
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      isTouchDevice: coarse,
      prefersReducedMotion: reduced,
    };
  });

  useEffect(() => {
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setPrefs({
        isTouchDevice: coarseQuery.matches,
        prefersReducedMotion: reducedQuery.matches,
      });
    };

    coarseQuery.addEventListener('change', update);
    reducedQuery.addEventListener('change', update);
    return () => {
      coarseQuery.removeEventListener('change', update);
      reducedQuery.removeEventListener('change', update);
    };
  }, []);

  return prefs;
}
