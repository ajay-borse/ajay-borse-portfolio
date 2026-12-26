import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BuildLoader } from './components/BuildLoader';
import { DotGridBackground } from './components/DotGridBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutStory } from './components/AboutStory';
import { ProjectsSection } from './components/ProjectsSection';
import { TechGraph } from './components/TechGraph';
import { EducationSection } from './components/EducationSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactSection } from './components/ContactSection';

const CommandMenu = lazy(() =>
  import('./components/CommandMenu').then((m) => ({ default: m.CommandMenu }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'about',
  'projects',
  'tech',
  'education',
  'timeline',
  'contact',
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling via Lenis synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Global Ctrl/Cmd + K shortcut for Command Menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active section in navbar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0.01,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24, duration: 0.95 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAFAF7] text-[#0B0D12]">
      {loading && <BuildLoader onComplete={handleLoaderComplete} />}

      <DotGridBackground />
      <CustomCursor />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="relative z-10">
        <Hero
          onExploreWork={() => handleNavigate('projects')}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutStory />
        <ProjectsSection />
        <TechGraph onNavigate={handleNavigate} />
        <EducationSection />
        <TimelineSection />
      </main>

      <ContactSection
        onNavigate={handleNavigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <Suspense fallback={null}>
        {commandOpen && (
          <CommandMenu
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onNavigate={handleNavigate}
            onOpenResume={() => setResumeOpen(true)}
          />
        )}
        {resumeOpen && (
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        )}
      </Suspense>
    </div>
  );
}
