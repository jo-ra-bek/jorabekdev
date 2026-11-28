import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Language, PROFILE } from '../data/portfolio';

interface NavbarProps {
  lang: Language;
}

const NAV_LABELS = {
  uz: {
    projects: 'Loyihalar',
    craft: 'Laboratoriya',
    experience: 'Tajriba',
    contact: 'Bog‘lanish',
    cta: 'Loyiha boshlash',
    openMenu: 'Menyuni ochish',
    closeMenu: 'Menyuni yopish',
  },
  en: {
    projects: 'Projects',
    craft: 'Craft Lab',
    experience: 'Experience',
    contact: 'Contact',
    cta: 'Start a Project',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
};

export function Navbar({ lang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = NAV_LABELS[lang];

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-[#FAFAFA]/90 dark:bg-[#07080A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('projects');
            }}
            className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            {t.projects}
          </a>
          <a
            href="#craft"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('craft');
            }}
            className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            {t.craft}
          </a>
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('experience');
            }}
            className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            {t.experience}
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            {t.contact}
          </a>
        </nav>

        {/* Zone 3: Single primary CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer"
          >
            {t.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 p-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#07080A] px-6 py-4">
          <nav className="flex flex-col gap-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="py-2 hover:text-zinc-950 dark:hover:text-white"
            >
              {t.projects}
            </a>
            <a
              href="#craft"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('craft');
              }}
              className="py-2 hover:text-zinc-950 dark:hover:text-white"
            >
              {t.craft}
            </a>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('experience');
              }}
              className="py-2 hover:text-zinc-950 dark:hover:text-white"
            >
              {t.experience}
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="py-2 hover:text-zinc-950 dark:hover:text-white"
            >
              {t.contact}
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="mt-2 w-full rounded-lg bg-[#2563EB] px-4 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              {t.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
