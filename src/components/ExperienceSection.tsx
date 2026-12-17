import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Award, Briefcase, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCE_ITEMS,
  LEADERSHIP_ITEMS,
  PORTFOLIO_IDENTITY,
} from '../data/portfolioData';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

export function ExperienceSection() {
  const { prefersReducedMotion } = useMotionCapabilities();
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const panels = gsap.utils.toArray<HTMLElement>('.exp-reveal-panel');
      panels.forEach((panel) => {
        gsap.fromTo(
          panel,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const primaryExperience = EXPERIENCE_ITEMS[0];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-b border-white/[0.08] bg-[#09090B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="exp-reveal-panel flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#CCFF00]">
              02 // EXPERIENCE &amp; LEADERSHIP
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl">
              Applied Data Science &amp; Campus Impact
            </h2>
          </div>

          <p className="max-w-md font-mono text-xs leading-relaxed tracking-[0.06em] text-[#F4F4F5]/55">
            Combining practical machine learning internship delivery with department-wide
            technical leadership and continuous certification.
          </p>
        </div>

        {/* Row 1: Featured Experience + Education Telemetry */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* CodeSoft Internship Featured Card */}
          <article
            data-cursor="[INSPECT]"
            className="exp-reveal-panel relative overflow-hidden rounded-sm border border-white/[0.08] bg-[#121215] p-6 sm:p-8 lg:col-span-8"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#CCFF00] via-[#38BDF8] to-transparent" />

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-[#CCFF00]">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{primaryExperience.statusCode}</span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl">
                  {primaryExperience.role}{' '}
                  <span className="text-[#38BDF8]">@ {primaryExperience.organization}</span>
                </h3>
              </div>

              <div className="rounded-sm border border-white/[0.1] bg-[#09090B] px-3.5 py-2 text-right font-mono text-[11px] tracking-[0.12em]">
                <p className="text-[#CCFF00]">{primaryExperience.period}</p>
                <p className="mt-0.5 text-[#F4F4F5]/55">{primaryExperience.location}</p>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F4F4F5]/80">
              {primaryExperience.summary}
            </p>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#F4F4F5]/45 uppercase">
                KEY DELIVERABLES
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {primaryExperience.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] text-[#38BDF8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Education Plate */}
          <aside
            data-cursor="[INSPECT]"
            className="exp-reveal-panel flex flex-col justify-between rounded-sm border border-white/[0.08] bg-[#121215] p-6 sm:p-8 lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#38BDF8]">
                <GraduationCap className="h-4 w-4" />
                <span>ACADEMIC NODE</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#F4F4F5]">
                B.Tech Computer Science Engineering
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F4F4F5]/70">
                Tulsiramji Gaikwad Patil College of Engineering &amp; Technology
              </p>
            </div>

            <div className="mt-8 space-y-2 border-t border-white/[0.08] pt-4 font-mono text-xs">
              <div className="flex items-center justify-between text-[#F4F4F5]/60">
                <span>GRADUATION</span>
                <span className="text-[#CCFF00]">CLASS OF 2027</span>
              </div>
              <div className="flex items-center justify-between text-[#F4F4F5]/60">
                <span>LOCATION</span>
                <span className="text-[#F4F4F5]">{PORTFOLIO_IDENTITY.location}</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Row 2: Leadership Matrix */}
        <div className="mt-10">
          <div className="exp-reveal-panel mb-4 flex items-center justify-between font-mono text-xs tracking-[0.18em] text-[#F4F4F5]/55">
            <span className="inline-flex items-center gap-2 text-[#38BDF8]">
              <Users className="h-3.5 w-3.5" />
              LEADERSHIP &amp; COMMUNITY
            </span>
            <span>03 ROLES</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEADERSHIP_ITEMS.map((item) => (
              <div
                key={item.role}
                data-cursor="[INSPECT]"
                className="exp-reveal-panel group flex flex-col justify-between rounded-sm border border-white/[0.08] bg-[#121215] p-6 transition-colors hover:border-white/[0.2]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
                    <span className="text-[#CCFF00]">LD.{item.index}</span>
                    <span className="text-[#F4F4F5]/45">{item.tag}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#F4F4F5] transition-colors group-hover:text-[#CCFF00]">
                    {item.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#38BDF8]">{item.organization}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#F4F4F5]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-[1px] w-full bg-white/[0.06] transition-colors group-hover:bg-[#CCFF00]/40" />
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: Certifications */}
        <div className="mt-10">
          <div className="exp-reveal-panel mb-4 flex items-center justify-between font-mono text-xs tracking-[0.18em] text-[#F4F4F5]/55">
            <span className="inline-flex items-center gap-2 text-[#CCFF00]">
              <Award className="h-3.5 w-3.5" />
              VERIFIED CERTIFICATIONS
            </span>
            <span>02 CREDENTIALS</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                data-cursor="[INSPECT]"
                className="exp-reveal-panel flex items-center justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#121215] px-6 py-5 transition-colors hover:border-[#CCFF00]/35"
              >
                <div className="space-y-1">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#38BDF8]">
                    {cert.code}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#F4F4F5]">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs text-[#F4F4F5]/60">Issued by {cert.issuer}</p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#CCFF00]/30 bg-[#CCFF00]/10 text-[#CCFF00]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
