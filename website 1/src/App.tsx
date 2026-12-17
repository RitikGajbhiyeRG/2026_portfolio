import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IDENTITY, type ProjectItem } from './data/portfolioData';
import { LenisProvider } from './context/LenisContext';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { SpatialHero } from './components/SpatialHero';
import { ProjectReel } from './components/ProjectReel';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ExperienceBento } from './components/ExperienceBento';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ContactFooter } from './components/ContactFooter';
import { Toast } from './components/Toast';

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function App() {
  const [revealReady, setRevealReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    await copyTextToClipboard(IDENTITY.contact.email);
    showToast(`COPIED EMAIL // ${IDENTITY.contact.email}`);
  }, [showToast]);

  const handleCopyPhone = useCallback(async () => {
    await copyTextToClipboard(IDENTITY.contact.phone);
    showToast(`COPIED PHONE // ${IDENTITY.contact.phone}`);
  }, [showToast]);

  const handleRevealStart = useCallback(() => {
    setRevealReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <LenisProvider>
      <div className="min-h-screen bg-[#F7F5EE] text-[#111111]">
        <CustomCursor />
        <Preloader
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />

        <Navbar onCopyEmail={handleCopyEmail} />

        <main>
          <SpatialHero revealReady={revealReady} onCopyEmail={handleCopyEmail} />
          <ProjectReel onSelectProject={setSelectedProject} />
          <ExperienceBento />
          <SkillsMatrix />
        </main>

        <ContactFooter
          onCopyEmail={handleCopyEmail}
          onCopyPhone={handleCopyPhone}
        />

        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
        />

        <Toast message={toastMessage} />
      </div>
    </LenisProvider>
  );
}

export default App;
