import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  const toastRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!message || !toastRef.current) return;
      gsap.fromTo(
        toastRef.current,
        { y: 24, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(1.7)' }
      );
    },
    { dependencies: [message] }
  );

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed right-6 bottom-6 z-[200]"
    >
      <div
        ref={toastRef}
        className="flex items-center gap-3 border-2 border-[#111111] bg-[#CCFF00] px-4 py-3 font-mono text-xs font-extrabold tracking-wider text-[#111111] shadow-[5px_5px_0px_#111111]"
      >
        <span className="flex h-5 w-5 items-center justify-center border border-[#111111] bg-[#111111] text-[#CCFF00]">
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
