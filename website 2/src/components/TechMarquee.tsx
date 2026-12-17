import { GOOGLE_PALETTE, TECH_STACK_MARQUEE } from '../data/portfolioData'

export function TechMarquee() {
  const repeated = [...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE]

  return (
    <section
      aria-label="Core AI and Data Science Technology Stack"
      className="relative overflow-hidden border-b border-[#0D0E12]/10 bg-white py-5 sm:py-6"
    >
      {/* Edge soft studio fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent" />

      <div className="animate-marquee items-center gap-4 sm:gap-5 pr-4 sm:pr-5">
        {repeated.map((badge, index) => {
          const token = GOOGLE_PALETTE[badge.colorKey]
          return (
            <div
              key={`${badge.name}-${index}`}
              className="group flex shrink-0 items-center gap-3 rounded-full border border-[#0D0E12]/10 bg-[#F8F9FA] py-2 pl-2.5 pr-5 transition-colors hover:border-[#0D0E12]/25 hover:bg-white"
            >
              {/* Pure-code geometric stack emblem */}
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white shadow-sm"
                style={{ backgroundColor: token.hex }}
              >
                {badge.glyph}
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-[-0.01em] text-[#0D0E12]">
                  {badge.name}
                </span>
                <span className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-[#0D0E12]/50 uppercase">
                  {badge.category}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
