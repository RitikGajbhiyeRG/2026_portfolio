import { useEffect, useState } from 'react';

export interface MotionCapabilities {
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
}

function readCapabilities(): MotionCapabilities {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return { isTouchDevice: false, prefersReducedMotion: false };
  }

  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  const noHover = window.matchMedia('(hover: none)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return {
    isTouchDevice: isCoarse || noHover,
    prefersReducedMotion: reduced,
  };
}

export function useMotionCapabilities(): MotionCapabilities {
  const [capabilities, setCapabilities] = useState<MotionCapabilities>(readCapabilities);

  useEffect(() => {
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const hoverQuery = window.matchMedia('(hover: none)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => setCapabilities(readCapabilities());

    coarseQuery.addEventListener('change', update);
    hoverQuery.addEventListener('change', update);
    reducedQuery.addEventListener('change', update);

    return () => {
      coarseQuery.removeEventListener('change', update);
      hoverQuery.removeEventListener('change', update);
      reducedQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
