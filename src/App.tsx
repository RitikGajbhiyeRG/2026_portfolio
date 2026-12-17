import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import type { ProjectItem } from './data/portfolioData';
import { useMotionCapabilities } from './hooks/useMotionCapabilities';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectReel } from './components/ProjectReel';
import { SkillsSection } from './components/SkillsSection';
import { SpatialHero } from './components/SpatialHero';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function App() {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [isPreloaderDone, setIsPreloaderDone] = useState(prefersReducedMotion);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const isHeroReady = prefersReducedMotion || isPreloaderDone;

  const appRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollVelocityRef = useRef<number>(0);

  // Sync Lenis smooth scroll with GSAP ScrollTrigger + ticker inside useGSAP
  useGSAP(
    () => {
      if (prefersReducedMotion) {
        return;
      }

      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenisRef.current = lenis;

      lenis.on('scroll', (instance) => {
        scrollVelocityRef.current = instance.velocity;
        ScrollTrigger.update();
      });

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(onTick);
        lenis.destroy();
        lenisRef.current = null;
        scrollVelocityRef.current = 0;
      };
    },
    { scope: appRef, dependencies: [prefersReducedMotion] },
  );

  // Pause Lenis scroll while CaseStudyDrawer is open without resetting scroll position
  useEffect(() => {
    const lenis = lenisRef.current;
    if (selectedProject) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [selectedProject]);

  // Refresh ScrollTrigger once preloader clears so pin bounds stay razor-accurate
  const handlePreloaderComplete = useCallback(() => {
    setIsPreloaderDone(true);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div ref={appRef} className="relative min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />

      <Navbar onNavigate={scrollToSection} />

      <main>
        <SpatialHero
          isReady={isHeroReady}
          onExploreWork={() => scrollToSection('work')}
          onJumpContact={() => scrollToSection('contact')}
        />

        <ProjectReel onSelectProject={setSelectedProject} />

        <ExperienceSection />

        <SkillsSection scrollVelocityRef={scrollVelocityRef} />
      </main>

      <ContactSection onBackToTop={() => scrollToSection('hero')} />

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default App;
