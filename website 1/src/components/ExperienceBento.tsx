import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award, Briefcase, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE, IDENTITY, LEADERSHIP } from '../data/portfolioData';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LEADERSHIP_ACCENT = {
  lime: {
    cardClass: 'nb-card',
    badge: 'bg-[#CCFF00] text-[#111111]',
    marker: 'bg-[#111111]',
  },
  sky: {
    cardClass: 'nb-card nb-card-sky',
    badge: 'bg-[#38BDF8] text-[#111111]',
    marker: 'bg-[#111111]',
  },
  coral: {
    cardClass: 'nb-card nb-card-coral',
    badge: 'bg-[#FF5C35] text-[#FFFFFF]',
    marker: 'bg-[#FFFFFF]',
  },
} as const;

export function ExperienceBento() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion } = useMotionPreferences();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const items = gsap.utils.toArray<HTMLElement>('.exp-bento-item', sectionRef.current);
      gsap.from(items, {
        y: 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="bg-architectural-grid relative border-b-2 border-[#111111] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#38BDF8] px-3 py-1 font-mono text-xs font-extrabold tracking-widest text-[#111111] shadow-[3px_3px_0px_#111111]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>02 // EXPERIENCE &amp; LEADERSHIP</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Industry Execution, Community &amp; Credentials
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed font-semibold text-[#4A4A54]">
            Bridging applied data science internships with technical department leadership and verified analytics foundations.
          </p>
        </div>

        {/* Asymmetric 12-Column Light Neo-Brutalist SaaS Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Experience Card (7 cols) */}
          <div
            data-cursor="[INSPECT]"
            className="exp-bento-item nb-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#CCFF00] px-3 py-1 font-mono text-[11px] font-extrabold tracking-widest text-[#111111] uppercase shadow-[3px_3px_0px_#111111]">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>EXPERIENCE // INTERNSHIP</span>
                </span>
                <span className="border-2 border-[#111111] bg-[#FEF08A] px-3 py-1 font-mono text-xs font-extrabold text-[#111111]">
                  {EXPERIENCE.mode} • {EXPERIENCE.period}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
                  {EXPERIENCE.role}
                </h3>
                <p className="mt-1.5 inline-block border-2 border-[#111111] bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-sm font-extrabold tracking-wide text-[#111111]">
                  @ {EXPERIENCE.company}
                </p>
                <p className="mt-4 text-base leading-relaxed font-medium text-[#4A4A54]">
                  {EXPERIENCE.summary}
                </p>
              </div>

              {/* Deliverable Breakdown */}
              <div className="space-y-2.5 border-t-2 border-[#111111] pt-5">
                <p className="font-mono text-[11px] font-extrabold tracking-widest text-[#111111] uppercase">
                  KEY DELIVERABLES
                </p>
                <ul className="space-y-2.5">
                  {EXPERIENCE.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed font-medium text-[#111111]"
                    >
                      <span className="mt-1.5 h-2.5 w-2.5 shrink-0 border border-[#111111] bg-[#CCFF00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t-2 border-[#111111] pt-5">
              {EXPERIENCE.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-[1.5px] border-[#111111] bg-[#F7F5EE] px-2.5 py-1 font-mono text-[11px] font-bold text-[#111111]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column Stack: Education + Certifications (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Education Bento Tile */}
            <div
              data-cursor="[INSPECT]"
              className="exp-bento-item nb-card nb-card-sky p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#38BDF8] px-2.5 py-1 font-mono text-[10px] font-extrabold tracking-widest text-[#111111] uppercase">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>ACADEMIC TRACK</span>
                </span>
                <span className="border-2 border-[#111111] bg-[#FEF08A] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#111111]">
                  {IDENTITY.education.graduation}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[#111111]">
                {IDENTITY.education.degree}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#4A4A54]">
                {IDENTITY.education.institution}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 border-2 border-[#111111] bg-[#F7F5EE] px-3 py-1 font-mono text-[11px] font-bold text-[#111111]">
                <span className="h-2 w-2 border border-[#111111] bg-[#38BDF8]" />
                <span>{IDENTITY.location}</span>
              </div>
            </div>

            {/* Certifications Bento Tile */}
            <div
              data-cursor="[INSPECT]"
              className="exp-bento-item nb-card nb-card-coral flex-1 p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#FF5C35] px-2.5 py-1 font-mono text-[10px] font-extrabold tracking-widest text-[#FFFFFF] uppercase">
                  <Award className="h-3.5 w-3.5" />
                  <span>CERTIFICATIONS</span>
                </span>
                <span className="font-mono text-[11px] font-bold text-[#4A4A54]">
                  0{CERTIFICATIONS.length} VERIFIED
                </span>
              </div>

              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-start justify-between gap-3 border-2 border-[#111111] bg-[#F7F5EE] p-3.5 shadow-[3px_3px_0px_#111111]"
                  >
                    <div className="space-y-1">
                      <p className="font-display text-sm font-bold text-[#111111] sm:text-base">
                        {cert.title}
                      </p>
                      <p className="font-mono text-[11px] font-semibold text-[#4A4A54]">
                        {cert.domain}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 border-2 border-[#111111] bg-[#CCFF00] px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#111111] uppercase">
                      <ShieldCheck className="h-3 w-3" />
                      <span>{cert.issuer}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row: 3 Leadership Bento Blocks */}
          <div className="lg:col-span-12">
            <div className="mb-4 flex items-center gap-2.5 font-mono text-xs font-extrabold tracking-widest text-[#111111] uppercase">
              <Users className="h-4 w-4 text-[#FF5C35]" />
              <span>LEADERSHIP &amp; TECHNICAL COMMUNITY</span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {LEADERSHIP.map((item, idx) => {
                const style = LEADERSHIP_ACCENT[item.accent];
                return (
                  <div
                    key={item.id}
                    data-cursor="[INSPECT]"
                    className={`exp-bento-item ${style.cardClass} flex flex-col justify-between p-6`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 border-2 border-[#111111] px-2.5 py-0.5 font-mono text-[10px] font-extrabold tracking-widest uppercase ${style.badge}`}
                        >
                          <span className={`h-1.5 w-1.5 ${style.marker}`} />
                          {item.badge}
                        </span>
                        <span className="font-mono text-xs font-extrabold text-[#4A4A54]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-[#111111]">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-mono text-xs font-extrabold text-[#0369A1]">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed font-medium text-[#4A4A54]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
