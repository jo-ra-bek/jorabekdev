import { ArrowUpRight, Command, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { HERO_COPY, Language, PROFILE } from '../data/portfolio';

interface HeroProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
  onOpenCommandPalette: () => void;
}

export function Hero({
  lang,
  onLangChange,
  theme,
  onThemeToggle,
  onOpenCommandPalette,
}: HeroProps) {
  const [imageError, setImageError] = useState(false);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left Column: Typographic Hierarchy & Utility Controls */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
              {PROFILE.location[lang]}
            </p>

            <h1
              className="mt-4 font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {HERO_COPY.headline[lang]}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {HERO_COPY.subheadline[lang]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>{HERO_COPY.primaryCta[lang]}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] px-4 py-3 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Command className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                <span>{HERO_COPY.secondaryCta[lang]}</span>
                <kbd className="ml-1 font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>

          {/* Workspace Preferences Strip (Language & Theme — kept cleanly outside Top Bar) */}
          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-zinc-200 dark:border-zinc-800/80 pt-6">
            <div
              role="group"
              aria-label={lang === 'uz' ? 'Tilni tanlash' : 'Select language'}
              className="inline-flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#111216] p-1"
            >
              <button
                type="button"
                onClick={() => onLangChange('uz')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'uz'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                O‘zbekcha
              </button>
              <button
                type="button"
                onClick={() => onLangChange('en')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={onThemeToggle}
              aria-label={
                theme === 'dark'
                  ? lang === 'uz'
                    ? 'Kunduzgi rejimga o‘tish'
                    : 'Switch to light mode'
                  : lang === 'uz'
                  ? 'Tungi rejimga o‘tish'
                  : 'Switch to dark mode'
              }
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>{lang === 'uz' ? 'Kunduzgi' : 'Light Mode'}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>{lang === 'uz' ? 'Tungi' : 'Dark Mode'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Matching-Height Editorial Studio Visual */}
        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[320px] lg:min-h-[460px] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#111216]">
            {!imageError ? (
              <img
                src={PROFILE.heroImage}
                alt={PROFILE.heroCaption[lang]}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-900 dark:to-zinc-950 p-8 text-center">
                <span className="font-display text-xl font-semibold text-zinc-800 dark:text-zinc-200">
                  {PROFILE.name}
                </span>
                <span className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                  {PROFILE.heroCaption[lang]}
                </span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-6 pb-5 pt-16">
              <p className="text-xs font-medium text-zinc-200">
                {PROFILE.heroCaption[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column KPI Strip Below Hero Split */}
      <div className="mt-12 grid grid-cols-1 gap-6 border-y border-zinc-200 dark:border-zinc-800/90 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {HERO_COPY.metrics.map((metric, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between gap-2 lg:border-r lg:border-zinc-200 lg:dark:border-zinc-800/80 lg:pr-6 lg:last:border-r-0 lg:last:pr-0"
          >
            <span className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
              {lang === 'uz' ? metric.value : metric.enValue}
            </span>
            <span className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {metric.label[lang]}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
