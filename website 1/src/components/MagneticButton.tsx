import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

type MagneticVariant = 'primary' | 'secondary' | 'sky';

interface MagneticButtonBaseProps {
  children: ReactNode;
  variant?: MagneticVariant;
  className?: string;
  cursorLabel?: string;
  radius?: number;
  strength?: number;
  ariaLabel?: string;
}

interface MagneticButtonAsButton extends MagneticButtonBaseProps {
  href?: undefined;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

interface MagneticButtonAsLink extends MagneticButtonBaseProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

type MagneticButtonProps = MagneticButtonAsButton | MagneticButtonAsLink;

const VARIANT_CLASSES: Record<MagneticVariant, string> = {
  primary: 'nb-btn-primary',
  secondary: 'nb-btn-secondary',
  sky: 'nb-btn-sky',
};

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = 'primary',
    className = '',
    cursorLabel = '[INSPECT]',
    radius = 70,
    strength = 0.28,
    ariaLabel,
  } = props;

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const { isTouchDevice, prefersReducedMotion } = useMotionPreferences();
  const disabled = isTouchDevice || prefersReducedMotion;

  useGSAP(
    () => {
      if (disabled) return;
      const el = wrapperRef.current;
      if (!el) return;

      const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3.out' });
      let pulled = false;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Distance from pointer to nearest point on the button's bounding box
        const clampedX = Math.max(rect.left, Math.min(e.clientX, rect.right));
        const clampedY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
        const edgeDist = Math.hypot(e.clientX - clampedX, e.clientY - clampedY);

        if (edgeDist <= radius) {
          pulled = true;
          const deltaX = (e.clientX - centerX) * strength;
          const deltaY = (e.clientY - centerY) * strength;
          xTo(Math.max(-18, Math.min(18, deltaX)));
          yTo(Math.max(-14, Math.min(14, deltaY)));
        } else if (pulled) {
          pulled = false;
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.72,
            ease: 'elastic.out(1, 0.4)',
            overwrite: 'auto',
          });
        }
      };

      const handleMouseLeaveWindow = () => {
        if (pulled) {
          pulled = false;
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.72,
            ease: 'elastic.out(1, 0.4)',
            overwrite: 'auto',
          });
        }
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeaveWindow);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      };
    },
    { dependencies: [disabled, radius, strength] }
  );

  const sharedClasses = `inline-flex items-center justify-center gap-2.5 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider select-none ${VARIANT_CLASSES[variant]} ${className}`;

  return (
    <div ref={wrapperRef} className="inline-block will-change-transform">
      {props.href !== undefined ? (
        <a
          href={props.href}
          target={props.target}
          rel={props.rel}
          onClick={props.onClick}
          data-cursor={cursorLabel}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </a>
      ) : (
        <button
          type={props.type ?? 'button'}
          onClick={props.onClick}
          data-cursor={cursorLabel}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </div>
  );
}
