import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, X } from 'lucide-react';
import { useEffect } from 'react';
import { Language, ProjectItem } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const MODAL_COPY = {
  uz: {
    challenge: 'Muammo va kontekst',
    architecture: 'Muhandislik yechimi',
    outcome: 'O‘lchanadigan natija',
    stack: 'Texnologiyalar',
    liveDemo: 'Jonli ko‘rish',
    sourceCode: 'Arxitektura kodi',
    prev: 'Oldingi loyiha',
    next: 'Keyingi loyiha',
    close: 'Yopish (ESC)',
  },
  en: {
    challenge: 'Challenge & Context',
    architecture: 'Architectural Decision',
    outcome: 'Measurable Outcome',
    stack: 'Technology Stack',
    liveDemo: 'Live Demo',
    sourceCode: 'Source Repository',
    prev: 'Previous Project',
    next: 'Next Project',
    close: 'Close (ESC)',
  },
};

export function CaseStudyModal({
  project,
  lang,
  onClose,
  onPrev,
  onNext,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const t = MODAL_COPY[lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#0D0E12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA]/95 dark:bg-[#0D0E12]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span>{project.categoryLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <h2
            id="case-study-title"
            className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {project.summary[lang]}
          </p>

          {/* Media Visual */}
          {project.image && (
            <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          {/* Metrics Row */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-y border-zinc-200 dark:border-zinc-800 py-5 sm:grid-cols-3">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <span className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
                  {m.value}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {m.label[lang]}
                </span>
              </div>
            ))}
          </div>

          {/* Engineering Deep Dive */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                01. {t.challenge}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.challenge[lang]}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                02. {t.architecture}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.architecture[lang]}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                03. {t.outcome}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.outcome[lang]}
              </p>
            </div>
          </div>

          {/* Tech Stack & Footer Nav */}
          <div className="mt-8 flex flex-col gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {t.stack}
              </div>
              <div className="mt-1 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                {project.stack.join(' · ')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>{t.sourceCode}</span>
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.liveDemo}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800/80 pt-5">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.prev}</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
            >
              <span>{t.next}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
