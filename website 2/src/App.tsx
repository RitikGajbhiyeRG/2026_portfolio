import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BootPreloader } from './components/BootPreloader'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import { ConnectModal } from './components/ConnectModal'
import { CustomCursor } from './components/CustomCursor'
import { ExperienceBento } from './components/ExperienceBento'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { ManifestoBanner } from './components/ManifestoBanner'
import { Navbar } from './components/Navbar'
import { ProjectShowcase } from './components/ProjectShowcase'
import { TechMarquee } from './components/TechMarquee'
import { PROFILE, type ProjectItem } from './data/portfolioData'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const TRACKED_SECTIONS = ['home', 'projects', 'experience', 'faq'] as const

export function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const copyTimerRef = useRef<number | null>(null)

  const [preloaderDone, setPreloaderDone] = useState(false)
  const [activeModelIndex, setActiveModelIndex] = useState(0)
  const [activeSection, setActiveSection] = useState<string>('home')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [connectOpen, setConnectOpen] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause background smooth scroll when preloader or overlay modal/drawer is active
  useEffect(() => {
    const lenis = lenisRef.current
    const shouldLock = !preloaderDone || Boolean(selectedProject) || connectOpen
    if (shouldLock) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [preloaderDone, selectedProject, connectOpen])

  // Track active navigation section via ScrollTrigger inside useGSAP
  useGSAP(
    () => {
      TRACKED_SECTIONS.forEach((id) => {
        const el = document.getElementById(id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        })
      })
    },
    { scope: rootRef },
  )

  // Refresh ScrollTrigger measurements once boot preloader opens
  useEffect(() => {
    if (!preloaderDone) return
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)
    return () => window.clearTimeout(timer)
  }, [preloaderDone])

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const handleCopyEmail = useCallback(() => {
    const email = PROFILE.contact.email
    const markCopied = () => {
      setEmailCopied(true)
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => {
        setEmailCopied(false)
      }, 2400)
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(markCopied).catch(() => {
        const textarea = document.createElement('textarea')
        textarea.value = email
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        markCopied()
      })
    } else {
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      markCopied()
    }
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#F8F9FA] text-[#0D0E12]">
      {/* Google 4-Color Boot Preloader */}
      <BootPreloader onComplete={() => setPreloaderDone(true)} />

      {/* Google 4-Color Spatial Reticle Cursor (Desktop fine-pointer + motion safe) */}
      <CustomCursor />

      {/* Floating Glassmorphic Pill Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenConnect={() => setConnectOpen(true)}
      />

      <main>
        {/* 1. Oversized Hero + Interactive 3D Neural Core + Spatial Dot Grid */}
        <HeroSection
          ready={preloaderDone}
          activeModelIndex={activeModelIndex}
          onSelectModel={setActiveModelIndex}
          onNavigateProjects={() => handleNavigate('projects')}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />

        {/* 2. Infinite Core Tech-Stack Logo Marquee */}
        <TechMarquee />

        {/* 3. Split Sticky HydroFlow-Style Flagship Project Showcase */}
        <ProjectShowcase
          activeModelIndex={activeModelIndex}
          onSelectModel={setActiveModelIndex}
          onOpenProject={setSelectedProject}
        />

        {/* 4. Bold Obsidian Manifesto Banner + Dual-Line Kinetic Marquee */}
        <ManifestoBanner onOpenProject={setSelectedProject} />

        {/* 5. Experience, Leadership, Education & Certifications Bento Grid */}
        <ExperienceBento />

        {/* 6. GSAP Interactive Accordion FAQ Section */}
        <FaqSection />
      </main>

      {/* 7. Oversized Edge-to-Edge RITIK Studio Footer */}
      <Footer
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
        onScrollTop={handleScrollTop}
      />

      {/* Interactive Case Study Drawer */}
      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(next) => setSelectedProject(next)}
      />

      {/* Quick Hire / Connect Modal */}
      <ConnectModal
        open={connectOpen}
        onClose={() => setConnectOpen(false)}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
      />
    </div>
  )
}

export default App
