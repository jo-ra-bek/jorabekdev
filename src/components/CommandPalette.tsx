import { ArrowRight, Copy, Globe, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Language, PROFILE, ProjectItem, PROJECTS } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  lang: Language;
  theme: 'dark' | 'light';
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export function CommandPalette({
  open,
  lang,
  theme,
  onClose,
  onSelectProject,
  onToggleTheme,
  onToggleLang,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const actions = useMemo(() => {
    const navItems = [
      {
        id: 'nav-projects',
        group: lang === 'uz' ? 'Navigatsiya' : 'Navigation',
        label: lang === 'uz' ? 'Loyihalar bo‘limiga o‘tish' : 'Jump to Selected Works',
        run: () => {
          onClose();
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-craft',
        group: lang === 'uz' ? 'Navigatsiya' : 'Navigation',
        label: lang === 'uz' ? 'Interaktiv Laboratoriyaga o‘tish' : 'Jump to Interactive Craft Lab',
        run: () => {
          onClose();
          document.getElementById('craft')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-exp',
        group: lang === 'uz' ? 'Navigatsiya' : 'Navigation',
        label: lang === 'uz' ? 'Tajriba va Texnologiyalar' : 'Jump to Experience & Stack',
        run: () => {
          onClose();
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-contact',
        group: lang === 'uz' ? 'Navigatsiya' : 'Navigation',
        label: lang === 'uz' ? 'Bog‘lanish bo‘limiga o‘tish' : 'Jump to Contact',
        run: () => {
          onClose();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: lang === 'uz' ? 'Loyihalar' : 'Case Studies',
      label: `${p.title} (${p.year})`,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    return [...navItems, ...projectItems];
  }, [lang, onClose, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'uz' ? 'Buyruqlar paneli' : 'Command Palette'}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#111216] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'uz'
                ? 'Loyiha yoki bo‘limni qidiring...'
                : 'Search projects, sections, or actions...'
            }
            className="w-full bg-transparent text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {/* Quick Preferences Actions */}
          <div className="mb-2 grid grid-cols-1 gap-1.5 sm:grid-cols-3 border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#2563EB]" />
              )}
              <span>
                {theme === 'dark'
                  ? lang === 'uz'
                    ? 'Kunduzgi rejim'
                    : 'Light Theme'
                  : lang === 'uz'
                  ? 'Tungi rejim'
                  : 'Dark Theme'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>{lang === 'uz' ? 'Switch to English' : 'O‘zbek tiliga o‘tish'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
              <span>
                {copied
                  ? lang === 'uz'
                    ? 'Nusxalandi!'
                    : 'Copied!'
                  : lang === 'uz'
                  ? 'Email nusxalash'
                  : 'Copy Email'}
              </span>
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-500">
              {lang === 'uz' ? 'Hech narsa topilmadi' : 'No matching commands'}
            </div>
          ) : (
            <div className="space-y-0.5">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="mr-2 font-mono text-[11px] text-zinc-400">
                      {item.group}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
