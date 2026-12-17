import { useEffect, useState } from 'react';
import { Copy, Menu, X } from 'lucide-react';
import { IDENTITY, NAV_SECTIONS } from '../data/portfolioData';
import { useLenisScroll } from '../context/lenisStore';

interface NavbarProps {
  onCopyEmail: () => void;
}

export function Navbar({ onCopyEmail }: NavbarProps) {
  const { scrollTo } = useLenisScroll();
  const [activeSection, setActiveSection] = useState<string>('work');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    setMobileOpen(false);
    scrollTo(`#${id}`, -76);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#111111] bg-[#F7F5EE]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        {/* Left: Monogram + Live Telemetry Pill */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => scrollTo(0, 0)}
            data-cursor="[TOP]"
            className="flex items-center gap-2 border-2 border-[#111111] bg-[#CCFF00] px-3 py-1.5 font-mono text-xs font-extrabold tracking-widest text-[#111111] shadow-[3px_3px_0px_#111111] transition-transform duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#111111]"
          >
            <span className="h-2 w-2 bg-[#111111]" />
            <span>{IDENTITY.monogram}</span>
          </button>

          <div className="hidden items-center gap-2 border-2 border-[#111111] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111] md:flex">
            <span className="animate-live-dot inline-block h-2.5 w-2.5 rounded-full border border-[#111111] bg-[#CCFF00]" />
            <span>{IDENTITY.telemetryStatus}</span>
          </div>
        </div>

        {/* Center/Right: Section Markers */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 lg:flex">
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                data-cursor="[INSPECT]"
                className={`border-2 px-3 py-1.5 font-mono text-[11px] font-extrabold tracking-wider transition-all duration-150 ${
                  isActive
                    ? 'border-[#111111] bg-[#CCFF00] text-[#111111] shadow-[3px_3px_0px_#111111]'
                    : 'border-transparent text-[#4A4A54] hover:border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111] hover:shadow-[3px_3px_0px_#111111]'
                }`}
              >
                <span className={isActive ? 'text-[#111111]' : 'text-[#FF5C35]'}>
                  {item.marker}
                </span>{' '}
                // {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Quick Copy Email + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCopyEmail}
            data-cursor="[COPY]"
            className="hidden items-center gap-2 border-2 border-[#111111] bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-[11px] font-extrabold tracking-wider text-[#111111] shadow-[3px_3px_0px_#111111] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[#FEF08A] hover:shadow-[4px_4px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#111111] sm:inline-flex"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>COPY EMAIL</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#111111] bg-[#FFFFFF] text-[#111111] shadow-[3px_3px_0px_#111111] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Live Telemetry Strip */}
      <div className="flex items-center justify-between border-t-2 border-[#111111] bg-[#FFFFFF] px-4 py-1.5 font-mono text-[10px] font-bold tracking-wider text-[#111111] md:hidden">
        <span className="flex items-center gap-2">
          <span className="animate-live-dot inline-block h-2 w-2 rounded-full border border-[#111111] bg-[#CCFF00]" />
          {IDENTITY.telemetryStatus}
        </span>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t-2 border-[#111111] bg-[#F7F5EE] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2.5">
            {NAV_SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className="flex items-center justify-between border-2 border-[#111111] bg-[#FFFFFF] px-3.5 py-2.5 text-left font-mono text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#CCFF00]"
              >
                <span>{item.fullMarker}</span>
                <span>→</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onCopyEmail();
              }}
              className="mt-1 flex items-center justify-center gap-2 border-2 border-[#111111] bg-[#CCFF00] px-3.5 py-2.5 font-mono text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_#111111]"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>COPY {IDENTITY.contact.email}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
