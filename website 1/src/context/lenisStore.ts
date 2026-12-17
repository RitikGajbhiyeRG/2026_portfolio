import { createContext, useContext, type MutableRefObject } from 'react';

export interface LenisContextValue {
  velocityRef: MutableRefObject<number>;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  stop: () => void;
  start: () => void;
}

export const LenisContext = createContext<LenisContextValue | null>(null);

export function useLenisScroll(): LenisContextValue {
  const ctx = useContext(LenisContext);
  if (!ctx) {
    throw new Error('useLenisScroll must be used within LenisProvider');
  }
  return ctx;
}
