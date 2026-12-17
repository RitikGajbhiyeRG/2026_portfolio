import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, PORTFOLIO_IDENTITY } from '../data/portfolioData';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('work');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_SECTIONS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            data-cursor="[INSPECT]"
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#CCFF00]/60 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#CCFF00]" />
            </span>
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F4F4F5] transition-colors group-hover:text-[#CCFF00]">
              {PORTFOLIO_IDENTITY.monogram}
            </span>
          </button>

          <span className="hidden h-4 w-[1px] bg-white/[0.12] md:block" />

          <p className="hidden truncate font-mono text-[11px] tracking-[0.14em] text-[#F4F4F5]/60 md:block">
            <span className="text-[#38BDF8]">●</span> {PORTFOLIO_IDENTITY.coordinates}
          </p>
        </div>

        <nav aria-label="Primary sections" className="hidden items-center gap-1 xl:flex">
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleLinkClick(section.id)}
                data-cursor="[INSPECT]"
                className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] transition-colors ${
                  isActive
                    ? 'border-[#CCFF00]/45 bg-[#CCFF00]/10 text-[#CCFF00]'
                    : 'border-transparent text-[#F4F4F5]/65 hover:border-white/[0.1] hover:bg-white/[0.03] hover:text-[#F4F4F5]'
                }`}
              >
                {section.fullMarker}
              </button>
            );
          })}
        </nav>

        <nav aria-label="Compact sections" className="hidden items-center gap-1 lg:flex xl:hidden">
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleLinkClick(section.id)}
                data-cursor="[INSPECT]"
                className={`rounded-sm border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.1em] transition-colors ${
                  isActive
                    ? 'border-[#CCFF00]/45 bg-[#CCFF00]/10 text-[#CCFF00]'
                    : 'border-transparent text-[#F4F4F5]/65 hover:text-[#F4F4F5]'
                }`}
              >
                {section.index} // {section.label.split(' ')[0]}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/[0.1] bg-[#121215] text-[#F4F4F5] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4 text-[#CCFF00]" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile telemetry readout + drawer */}
      <div className="border-t border-white/[0.06] bg-[#09090B]/90 px-4 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#F4F4F5]/55 md:hidden">
        <span className="text-[#38BDF8]">●</span> {PORTFOLIO_IDENTITY.coordinates}
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090B]/98 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleLinkClick(section.id)}
                  className={`flex items-center justify-between rounded-sm border px-4 py-3 text-left font-mono text-xs tracking-[0.14em] ${
                    isActive
                      ? 'border-[#CCFF00]/50 bg-[#CCFF00]/10 text-[#CCFF00]'
                      : 'border-white/[0.08] bg-[#121215] text-[#F4F4F5]/80'
                  }`}
                >
                  <span>{section.fullMarker}</span>
                  <span className="text-[10px] text-[#38BDF8]">JUMP →</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
