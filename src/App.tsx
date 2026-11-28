import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CraftLab } from './components/CraftLab';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { MarqueeDivider } from './components/MarqueeDivider';
import { Navbar } from './components/Navbar';
import { ProjectsBento } from './components/ProjectsBento';
import { Language, ProjectItem, PROJECTS } from './data/portfolio';

export default function App() {
  const [lang, setLang] = useState<Language>('uz');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Sync <html lang>
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCycleProject = (direction: -1 | 1) => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0C] dark:bg-[#07080A] dark:text-[#F4F4F6] transition-colors duration-200">
        <Navbar lang={lang} />

        <main>
          <Hero
            lang={lang}
            onLangChange={setLang}
            theme={theme}
            onThemeToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            onOpenCommandPalette={() => setPaletteOpen(true)}
          />

          <MarqueeDivider lang={lang} />

          <ProjectsBento
            lang={lang}
            onSelectProject={(project) => setSelectedProject(project)}
          />

          <CraftLab lang={lang} />

          <ExperienceSection lang={lang} />

          <ContactSection lang={lang} />
        </main>

        <CaseStudyModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
          onPrev={() => handleCycleProject(-1)}
          onNext={() => handleCycleProject(1)}
        />

        <CommandPalette
          open={paletteOpen}
          lang={lang}
          theme={theme}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={(project) => setSelectedProject(project)}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onToggleLang={() => setLang((prev) => (prev === 'uz' ? 'en' : 'uz'))}
        />
      </div>
    </MotionConfig>
  );
}
