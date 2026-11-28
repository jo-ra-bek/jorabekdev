import { ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { Language, ProjectCategory, ProjectItem, PROJECTS } from '../data/portfolio';

interface ProjectsBentoProps {
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
}

const COPY = {
  uz: {
    eyebrow: 'Tanlangan Loyihalar',
    heading: 'Ishlab chiqilgan tizimlar va mahsulotlar',
    subtitle:
      'Har bir loyiha real foydalanuvchi tezligi, kengaytiriladigan kod bazasi va aniq vizual iyerarxiya asosida yaratilgan.',
    filters: [
      { id: 'all' as ProjectCategory, label: 'Barchasi' },
      { id: 'web' as ProjectCategory, label: 'Web Platformalar' },
      { id: 'systems' as ProjectCategory, label: 'Dizayn Tizimlari' },
      { id: 'interactive' as ProjectCategory, label: 'Interaktiv UI' },
    ],
    openCase: 'Tafsilotni ochish',
    empty: 'Bu toifada hozircha loyiha topilmadi.',
  },
  en: {
    eyebrow: 'Selected Works',
    heading: 'Engineered systems and web products',
    subtitle:
      'Each case study pairs measurable runtime speed with resilient component architecture and editorial clarity.',
    filters: [
      { id: 'all' as ProjectCategory, label: 'All Works' },
      { id: 'web' as ProjectCategory, label: 'Web Platforms' },
      { id: 'systems' as ProjectCategory, label: 'Design Systems' },
      { id: 'interactive' as ProjectCategory, label: 'Interactive UI' },
    ],
    openCase: 'View Case Study',
    empty: 'No projects found in this category.',
  },
};

function ProjectThumbnail({
  project,
  lang,
}: {
  project: ProjectItem;
  lang: Language;
}) {
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    // Bespoke inline architectural SVG / typographic card for Pulse CLI or fallback
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-900 dark:bg-[#0B0D12] p-6 text-zinc-100">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
          <span>vite-plugin-pulse</span>
          <span className="tabular-nums">0.00 CLS</span>
        </div>

        <svg
          viewBox="0 0 320 120"
          className="my-4 w-full"
          aria-hidden="true"
        >
          <line x1="0" y1="95" x2="320" y2="95" stroke="currentColor" strokeOpacity="0.15" />
          <line x1="0" y1="60" x2="320" y2="60" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
          <line x1="0" y1="25" x2="320" y2="25" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="4 4" />
          <path
            d="M 10 88 C 55 86, 75 34, 120 42 C 165 50, 195 20, 240 24 C 275 27, 295 16, 312 14"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="120" cy="42" r="4" fill="#2563EB" />
          <circle cx="240" cy="24" r="4" fill="#2563EB" />
          <circle cx="312" cy="14" r="4.5" fill="#FAFAFA" stroke="#2563EB" strokeWidth="2" />
        </svg>

        <div className="grid grid-cols-3 gap-3 border-t border-zinc-800 pt-3 font-mono text-xs">
          <div>
            <div className="text-zinc-500">LCP</div>
            <div className="mt-0.5 text-zinc-100 tabular-nums">0.72s</div>
          </div>
          <div>
            <div className="text-zinc-500">INP</div>
            <div className="mt-0.5 text-zinc-100 tabular-nums">34ms</div>
          </div>
          <div>
            <div className="text-zinc-500">Gzip</div>
            <div className="mt-0.5 text-zinc-100 tabular-nums">1.1 KB</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-zinc-200 dark:bg-zinc-900">
      <img
        src={project.image}
        alt={`${project.title} — ${project.categoryLabel[lang]}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-65" />
    </div>
  );
}

export function ProjectsBento({ lang, onSelectProject }: ProjectsBentoProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const t = COPY[lang];

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
            {t.eyebrow}
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div
          role="tablist"
          aria-label={t.eyebrow}
          className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#111216] p-1"
        >
          {t.filters.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] py-16 text-center">
          <Layers className="h-8 w-8 text-zinc-400" />
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{t.empty}</p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isFlagship = activeCategory === 'all' && index === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] transition-colors duration-150 hover:border-zinc-300 dark:hover:border-zinc-700 ${
                  isFlagship ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB] cursor-pointer"
                >
                  <div
                    className={`w-full overflow-hidden border-b border-zinc-200 dark:border-zinc-800 ${
                      isFlagship ? 'aspect-[16/10] lg:aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectThumbnail project={project} lang={lang} />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {/* Clean unboxed metadata with typographic separators (no pills) */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                        <span>{project.categoryLabel[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <div className="mt-2.5 flex items-start justify-between gap-4">
                        <h3
                          className={`font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors duration-150 ${
                            isFlagship ? 'text-2xl sm:text-3xl' : 'text-xl'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]" />
                      </div>

                      <p
                        className={`mt-2.5 leading-relaxed text-zinc-600 dark:text-zinc-400 ${
                          isFlagship ? 'max-w-2xl text-sm sm:text-base' : 'text-sm'
                        }`}
                      >
                        {project.summary[lang]}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
                      <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {project.stack.join(' · ')}
                      </div>
                      <span className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
                        {t.openCase}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
