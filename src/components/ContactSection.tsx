import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onBackToTop: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function ContactSection({ onBackToTop }: ContactSectionProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '.contact-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = PORTFOLIO_IDENTITY.contact.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = email;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      setToastVisible(true);

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        setToastVisible(false);
      }, 3200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#09090B] pt-24 pb-12 sm:pt-32"
    >
      {/* Subtle lab grid background */}
      <div aria-hidden="true" className="lab-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_at_bottom,rgba(204,255,0,0.09),transparent_62%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="contact-reveal flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <p className="font-mono text-xs tracking-[0.2em] text-[#CCFF00]">04 // CONTACT</p>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#38BDF8]">
            <span className="h-2 w-2 rounded-full bg-[#CCFF00]" />
            OPEN FOR DATA SCIENCE, ML &amp; GEN-AI OPPORTUNITIES
          </span>
        </div>

        {/* Main Contact Console */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="contact-reveal space-y-6 lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.96] font-bold tracking-[-0.03em] text-[#F4F4F5] uppercase">
              Let&apos;s Build{' '}
              <span className="text-[#CCFF00]">Practical AI</span> Systems.
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[#F4F4F5]/70 sm:text-lg">
              Looking for an engineer passionate about end-to-end data science pipelines,
              retrieval-augmented generation, or privacy-first local LLM applications? Reach out
              directly or copy my address in one click.
            </p>

            {/* Primary Magnetic Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                onClick={handleCopyEmail}
                cursorLabel={copied ? '[COPIED]' : '[CONNECT]'}
                className="rounded-sm border border-[#CCFF00] bg-[#CCFF00] px-6 py-4 font-mono text-xs font-semibold tracking-[0.14em] text-[#09090B] uppercase transition-shadow hover:shadow-[0_0_28px_rgba(204,255,0,0.3)]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>
                  {copied ? 'Email Copied' : `Copy Email — ${PORTFOLIO_IDENTITY.contact.email}`}
                </span>
              </MagneticButton>

              <MagneticButton
                href={`mailto:${PORTFOLIO_IDENTITY.contact.email}`}
                cursorLabel="[CONNECT]"
                className="rounded-sm border border-white/[0.14] bg-[#121215] px-5 py-4 font-mono text-xs font-medium tracking-[0.14em] text-[#F4F4F5] uppercase transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
              >
                <Mail className="h-4 w-4" />
                <span>Direct Mail</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Direct Channels Grid */}
          <div className="contact-reveal grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <a
              href={PORTFOLIO_IDENTITY.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="[CONNECT]"
              className="group flex flex-col justify-between rounded-sm border border-white/[0.08] bg-[#121215] p-5 transition-colors hover:border-[#38BDF8]/60"
            >
              <div className="flex items-center justify-between text-[#38BDF8]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#F4F4F5]/45">
                  NETWORK PROFILE
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-[#F4F4F5] group-hover:text-[#38BDF8]">
                  LinkedIn
                </p>
              </div>
            </a>

            <a
              href={PORTFOLIO_IDENTITY.contact.phoneHref}
              data-cursor="[CONNECT]"
              className="group flex flex-col justify-between rounded-sm border border-white/[0.08] bg-[#121215] p-5 transition-colors hover:border-[#CCFF00]/60"
            >
              <div className="flex items-center justify-between text-[#CCFF00]">
                <Phone className="h-5 w-5" />
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#F4F4F5]/45">
                  DIRECT LINE
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#F4F4F5] group-hover:text-[#CCFF00]">
                  {PORTFOLIO_IDENTITY.contact.phone}
                </p>
              </div>
            </a>

            <div className="flex items-center justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#121215] p-5 sm:col-span-2">
              <div className="space-y-1">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#38BDF8]">
                  LAB COORDINATES
                </p>
                <p className="font-mono text-xs text-[#F4F4F5]/80">
                  {PORTFOLIO_IDENTITY.coordinates}
                </p>
              </div>
              <MapPin className="h-5 w-5 shrink-0 text-[#CCFF00]" />
            </div>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-[11px] tracking-[0.14em] text-[#F4F4F5]/50">
          <p>© {CURRENT_YEAR} {PORTFOLIO_IDENTITY.name} — ALL RIGHTS RESERVED</p>

          <MagneticButton
            onClick={onBackToTop}
            cursorLabel="[INSPECT]"
            className="rounded-sm border border-white/[0.12] bg-[#121215] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#F4F4F5] transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
          >
            <span>BACK TO ORIGIN</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>

      {/* Live Clipboard Toast Feedback */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-5 bottom-6 z-[95] flex items-center gap-3 rounded-sm border border-[#CCFF00]/60 bg-[#121215]/95 px-4 py-3 font-mono text-xs text-[#F4F4F5] shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-300 ${
          toastVisible
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-[#CCFF00] text-[#09090B]">
          <Check className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="font-semibold tracking-[0.12em] text-[#CCFF00]">COPIED TO CLIPBOARD</p>
          <p className="text-[11px] text-[#F4F4F5]/75">{PORTFOLIO_IDENTITY.contact.email}</p>
        </div>
      </div>
    </footer>
  );
}
