import { ArrowUp, Copy, ExternalLink, Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { IDENTITY } from '../data/portfolioData';
import { useLenisScroll } from '../context/lenisStore';
import { MagneticButton } from './MagneticButton';

interface ContactFooterProps {
  onCopyEmail: () => void;
  onCopyPhone: () => void;
}

export function ContactFooter({ onCopyEmail, onCopyPhone }: ContactFooterProps) {
  const { scrollTo } = useLenisScroll();

  return (
    <footer
      id="contact"
      className="bg-architectural-grid relative pt-20 pb-12 lg:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Marker */}
        <div className="mb-8 inline-flex items-center gap-2 border-2 border-[#111111] bg-[#CCFF00] px-3 py-1 font-mono text-xs font-extrabold tracking-widest text-[#111111] shadow-[3px_3px_0px_#111111]">
          <Terminal className="h-3.5 w-3.5" />
          <span>04 // CONTACT</span>
        </div>

        {/* High-Contrast Light Neo-Brutalist SaaS CTA Bento Frame */}
        <div className="relative overflow-hidden border-2 border-[#111111] bg-[#FFFFFF] p-7 shadow-[8px_8px_0px_#111111] sm:p-10 lg:p-12">
          {/* Decorative Neo-Brutalist Top Accent Strip */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 flex h-2.5 border-b-2 border-[#111111]"
          >
            <div className="w-1/2 bg-[#CCFF00]" />
            <div className="w-1/4 border-l-2 border-[#111111] bg-[#38BDF8]" />
            <div className="w-1/4 border-l-2 border-[#111111] bg-[#FF5C35]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-end gap-10 pt-3 lg:grid-cols-12">
            {/* Left Copy & Primary Copy Email CTA */}
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#FEF08A] px-3 py-1 font-mono text-[11px] font-extrabold tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111]">
                <span className="animate-live-dot h-2.5 w-2.5 rounded-full border border-[#111111] bg-[#CCFF00]" />
                <span>{IDENTITY.telemetryStatus}</span>
              </div>

              <h2 className="font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#111111] sm:text-5xl">
                Ready to ship{' '}
                <span className="inline-block border-2 border-[#111111] bg-[#CCFF00] px-2.5 py-0.5 shadow-[4px_4px_0px_#111111]">
                  Data Science, ML &amp; GenAI
                </span>{' '}
                systems that deliver real impact.
              </h2>

              <p className="max-w-xl text-base leading-relaxed font-medium text-[#4A4A54]">
                Open to Data Science, Machine Learning, and Generative AI internships, collaborative research builds, and engineering roles.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton
                  variant="primary"
                  cursorLabel="[COPY]"
                  onClick={onCopyEmail}
                >
                  <Copy className="h-4 w-4 stroke-[2.5]" />
                  <span>Copy Email — {IDENTITY.contact.email}</span>
                </MagneticButton>

                <MagneticButton
                  variant="sky"
                  href={IDENTITY.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  cursorLabel="[INSPECT]"
                >
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="h-4 w-4 text-[#111111]" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Direct Contact Channels Bento Stack */}
            <div className="flex flex-col gap-3.5 lg:col-span-5">
              {/* Email Channel Card */}
              <div className="flex items-center justify-between gap-3 border-2 border-[#111111] bg-[#F7F5EE] p-4 shadow-[4px_4px_0px_#111111] transition-colors hover:bg-[#ECFCB2]">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-extrabold tracking-widest text-[#111111] uppercase">
                    DIRECT EMAIL
                  </p>
                  <a
                    href={`mailto:${IDENTITY.contact.email}`}
                    data-cursor="[INSPECT]"
                    className="mt-1 block truncate font-mono text-sm font-bold text-[#111111] hover:underline"
                  >
                    {IDENTITY.contact.email}
                  </a>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    data-cursor="[COPY]"
                    aria-label="Copy email address"
                    className="flex h-9 w-9 items-center justify-center border-2 border-[#111111] bg-[#CCFF00] text-[#111111] shadow-[2px_2px_0px_#111111] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px]"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <a
                    href={`mailto:${IDENTITY.contact.email}`}
                    data-cursor="[INSPECT]"
                    aria-label="Send email"
                    className="flex h-9 w-9 items-center justify-center border-2 border-[#111111] bg-[#FFFFFF] text-[#111111] shadow-[2px_2px_0px_#111111] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px]"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Phone Channel Card */}
              <div className="flex items-center justify-between gap-3 border-2 border-[#111111] bg-[#F7F5EE] p-4 shadow-[4px_4px_0px_#111111] transition-colors hover:bg-[#E0F2FE]">
                <div>
                  <p className="font-mono text-[10px] font-extrabold tracking-widest text-[#111111] uppercase">
                    PHONE / DIRECT LINE
                  </p>
                  <a
                    href={IDENTITY.contact.phoneHref}
                    data-cursor="[INSPECT]"
                    className="mt-1 block font-mono text-sm font-bold text-[#111111] hover:underline"
                  >
                    {IDENTITY.contact.phone}
                  </a>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={onCopyPhone}
                    data-cursor="[COPY]"
                    aria-label="Copy phone number"
                    className="flex h-9 w-9 items-center justify-center border-2 border-[#111111] bg-[#38BDF8] text-[#111111] shadow-[2px_2px_0px_#111111] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px]"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <a
                    href={IDENTITY.contact.phoneHref}
                    data-cursor="[INSPECT]"
                    aria-label="Call phone number"
                    className="flex h-9 w-9 items-center justify-center border-2 border-[#111111] bg-[#FFFFFF] text-[#111111] shadow-[2px_2px_0px_#111111] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px]"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* LinkedIn + Location Strip */}
              <div className="flex items-center justify-between gap-3 border-2 border-[#111111] bg-[#F7F5EE] p-4 shadow-[4px_4px_0px_#111111]">
                <div className="flex items-center gap-2.5 text-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-[#FF5C35]" />
                  <span className="font-mono text-xs font-bold text-[#111111]">
                    {IDENTITY.location}
                  </span>
                </div>
                <a
                  href={IDENTITY.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="[INSPECT]"
                  className="inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#38BDF8] px-2.5 py-1 font-mono text-xs font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-[#111111] pt-6 font-mono text-xs font-bold text-[#4A4A54] sm:flex-row">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-extrabold text-[#111111]">{IDENTITY.name}</span>
            <span>•</span>
            <span>
              {IDENTITY.education.degree} ({IDENTITY.education.graduation})
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollTo(0, 0)}
            data-cursor="[TOP]"
            className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#FFFFFF] px-3.5 py-2 font-mono text-[11px] font-extrabold tracking-wider text-[#111111] uppercase shadow-[3px_3px_0px_#111111] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[#CCFF00] hover:shadow-[4px_4px_0px_#111111]"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
