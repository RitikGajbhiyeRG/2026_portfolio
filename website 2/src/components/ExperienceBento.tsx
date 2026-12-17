import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Sparkles,
  Users,
} from 'lucide-react'
import { useRef } from 'react'
import { BENTO_ITEMS, GOOGLE_PALETTE, type BentoItem } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

function getCardIcon(type: BentoItem['type']) {
  switch (type) {
    case 'experience':
      return Briefcase
    case 'education':
      return GraduationCap
    case 'leadership':
      return Users
    case 'event':
      return Sparkles
    case 'community':
      return Cpu
    case 'certification':
      return Award
  }
}

/** Pure-code miniature IBM Telecom Churn visual embedded inside the CodeSoft Internship bento card */
function ChurnMiniChart() {
  const points = [
    { label: 'M-to-M', pct: 43, color: '#EA4335' },
    { label: '1-Year', pct: 11, color: '#FBBC05' },
    { label: '2-Year', pct: 3, color: '#34A853' },
  ]
  return (
    <div className="mt-5 rounded-2xl border border-[#0D0E12]/10 bg-[#F8F9FA] p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] font-bold tracking-[0.15em] text-[#0D0E12]/60 uppercase">
          IBM CHURN RATE BY CONTRACT COHORT (EDA)
        </span>
        <span className="rounded-full bg-[#4285F4]/12 px-2 py-0.5 font-mono text-[9px] font-bold text-[#4285F4]">
          PIPELINE OUTPUT
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {points.map((p) => (
          <div key={p.label} className="rounded-xl bg-white p-2.5 border border-[#0D0E12]/8">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] font-semibold text-[#0D0E12]/60">
                {p.label}
              </span>
              <span className="font-mono text-xs font-bold" style={{ color: p.color }}>
                {p.pct}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0D0E12]/8">
              <div
                className="h-full rounded-full"
                style={{ width: `${Math.min(100, p.pct * 2.1)}%`, backgroundColor: p.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ExperienceBento() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) return

      gsap.from('.bento-card', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.bento-grid',
          start: 'top 82%',
          once: true,
        },
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#F8F9FA] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-5 pb-12 sm:pb-16 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D0E12]/12 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#0D0E12]/70 uppercase shadow-xs">
              <Award className="h-3.5 w-3.5 text-[#34A853]" />
              <span>03 // EXPERIENCE, LEADERSHIP &amp; CREDENTIALS</span>
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.04em] leading-[0.95] text-[#0D0E12]">
              PROVEN IN{' '}
              <span className="g-gradient-text font-syne font-extrabold">
                EXECUTION
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#0D0E12]/68">
            Combining hands-on Data Science internship delivery, CSE department
            leadership, national-level student tech organizing, and verified IBM
            credentials.
          </p>
        </div>

        {/* Clean 3-Column Bento Grid */}
        <div className="bento-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BENTO_ITEMS.map((item) => {
            const Icon = getCardIcon(item.type)
            const palette = GOOGLE_PALETTE[item.colorKey]
            const readableAccent =
              item.colorKey === 'yellow' ? '#9A6700' : item.accentHex

            return (
              <article
                key={item.id}
                className={`bento-card studio-card relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:p-7 ${
                  item.spanTwo ? 'md:col-span-2' : ''
                }`}
              >
                {/* Signature 4-Color / Accent Top Border */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 ${
                    item.gradientTopBar ? 'g-gradient-bar' : ''
                  }`}
                  style={
                    item.gradientTopBar ? undefined : { backgroundColor: item.accentHex }
                  }
                />

                <div>
                  {/* Card Eyebrow & Period Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
                      style={{
                        backgroundColor: palette.softBg,
                        color: readableAccent,
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.eyebrow}
                    </span>

                    <span className="font-mono text-[11px] font-semibold text-[#0D0E12]/52">
                      {item.period}
                    </span>
                  </div>

                  {/* Role & Organization */}
                  <div className="mt-4">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#0D0E12]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#0D0E12]/65">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#0D0E12]/72">
                    {item.summary}
                  </p>

                  {/* Highlights List */}
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[#0D0E12]/78"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: readableAccent }}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Featured Inline Churn Chart on CodeSoft Card */}
                  {item.id === 'codesoft-internship' && <ChurnMiniChart />}

                  {/* Dual Verified Credential Badges on Certifications Card */}
                  {item.id === 'certifications-card' && (
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-[#4285F4]/25 bg-[#4285F4]/[0.06] p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#4285F4] uppercase">
                            IBM CREDENTIAL
                          </span>
                          <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
                        </div>
                        <p className="mt-1.5 font-display text-sm font-bold text-[#0D0E12]">
                          Introduction to Data Analyst
                        </p>
                        <p className="mt-0.5 text-xs text-[#0D0E12]/62">
                          Data ecosystems, analytical frameworks &amp; visualization fundamentals
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[#34A853]/25 bg-[#34A853]/[0.06] p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#34A853] uppercase">
                            PRACTITIONER TRACK
                          </span>
                          <span className="h-2 w-2 rounded-full bg-[#34A853]" />
                        </div>
                        <p className="mt-1.5 font-display text-sm font-bold text-[#0D0E12]">
                          Data Science Course — CodeWithHarry
                        </p>
                        <p className="mt-0.5 text-xs text-[#0D0E12]/62">
                          Applied Python, Pandas, NumPy, EDA, and Scikit-learn modeling
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Skill / Tag Pills */}
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#0D0E12]/8 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#0D0E12]/10 bg-[#F8F9FA] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0D0E12]/72"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
