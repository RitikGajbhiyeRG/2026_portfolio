import { useRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

const MAGNETIC_RADIUS = 70;
const MAX_PULL = 18;

type CommonProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  strength?: number;
  cursorLabel?: string;
};

type MagneticAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type MagneticAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
  };

export type MagneticButtonProps = MagneticAsButton | MagneticAsLink;

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className = '',
    innerClassName = '',
    strength = 0.36,
    cursorLabel = '[CONNECT]',
    ...rest
  } = props;

  const { isTouchDevice, prefersReducedMotion } = useMotionCapabilities();
  const isDisabled = isTouchDevice || prefersReducedMotion;

  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      if (isDisabled) return;
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      let isEngaged = false;

      const moveOuterX = gsap.quickTo(outer, 'x', { duration: 0.32, ease: 'power3.out' });
      const moveOuterY = gsap.quickTo(outer, 'y', { duration: 0.32, ease: 'power3.out' });
      const moveInnerX = gsap.quickTo(inner, 'x', { duration: 0.38, ease: 'power3.out' });
      const moveInnerY = gsap.quickTo(inner, 'y', { duration: 0.38, ease: 'power3.out' });

      const release = () => {
        if (!isEngaged) return;
        isEngaged = false;
        gsap.to(outer, {
          x: 0,
          y: 0,
          duration: 0.85,
          ease: 'elastic.out(1, 0.4)',
          overwrite: 'auto',
        });
        gsap.to(inner, {
          x: 0,
          y: 0,
          duration: 0.85,
          ease: 'elastic.out(1, 0.4)',
          overwrite: 'auto',
        });
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        const rect = outer.getBoundingClientRect();

        const dxEdge = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
        const dyEdge = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
        const edgeDistance = Math.hypot(dxEdge, dyEdge);

        if (edgeDistance <= MAGNETIC_RADIUS) {
          isEngaged = true;
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const proximity = 1 - edgeDistance / MAGNETIC_RADIUS;
          const pullFactor = strength * (0.45 + 0.55 * proximity);

          const targetX = gsap.utils.clamp(-MAX_PULL, MAX_PULL, (e.clientX - centerX) * pullFactor);
          const targetY = gsap.utils.clamp(-MAX_PULL, MAX_PULL, (e.clientY - centerY) * pullFactor);

          moveOuterX(targetX);
          moveOuterY(targetY);
          moveInnerX(targetX * 0.38);
          moveInnerY(targetY * 0.38);
        } else {
          release();
        }
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', release);

      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('mouseleave', release);
      };
    },
    { scope: outerRef, dependencies: [isDisabled, strength] },
  );

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest as Omit<MagneticAsLink, keyof CommonProps>;
    return (
      <a
        ref={(node) => {
          outerRef.current = node;
        }}
        href={href}
        data-cursor={cursorLabel}
        className={`inline-flex items-center justify-center will-change-transform ${className}`}
        {...anchorProps}
      >
        <span
          ref={innerRef}
          className={`inline-flex items-center justify-center gap-2 will-change-transform ${innerClassName}`}
        >
          {children}
        </span>
      </a>
    );
  }

  const buttonProps = rest as Omit<MagneticAsButton, keyof CommonProps>;
  return (
    <button
      ref={(node) => {
        outerRef.current = node;
      }}
      type={buttonProps.type ?? 'button'}
      data-cursor={cursorLabel}
      className={`inline-flex items-center justify-center will-change-transform ${className}`}
      {...buttonProps}
    >
      <span
        ref={innerRef}
        className={`inline-flex items-center justify-center gap-2 will-change-transform ${innerClassName}`}
      >
        {children}
      </span>
    </button>
  );
}
