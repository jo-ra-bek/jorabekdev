import { EXPERIENCES, Language, STACK_GROUPS } from '../data/portfolio';

interface ExperienceSectionProps {
  lang: Language;
}

const EXP_COPY = {
  uz: {
    eyebrow: 'Tajriba & Texnik Arxitektura',
    heading: 'Ish tajribasi va muhandislik yo‘nalishlari',
    stackHeading: 'Texnologik Ekotizim',
  },
  en: {
    eyebrow: 'Experience & Architecture',
    heading: 'Career timeline and engineering capabilities',
    stackHeading: 'Core Technical Stack',
  },
};

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const t = EXP_COPY[lang];

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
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
      </div>

      {/* Editorial 2-column Timeline separated by hairline dividers */}
      <div className="mt-12 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
        {EXPERIENCES.map((exp, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-4">
              <div className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                {exp.period}
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                {exp.role[lang]}
              </h3>
              <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                <span>{exp.company}</span>
                <span className="mx-2 text-zinc-400" aria-hidden="true">·</span>
                <span>{exp.location[lang]}</span>
              </div>
            </div>

            <div className="md:col-span-8 flex flex-col justify-between gap-4">
              <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item[lang]}</li>
                ))}
              </ul>
              <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {exp.stack.join(' · ')}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Structured Engineering Stack Matrix */}
      <div className="mt-16">
        <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          {t.stackHeading}
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STACK_GROUPS.map((group, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] p-6"
            >
              <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                0{idx + 1}. {group.title[lang]}
              </h4>
              <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800/80 text-sm text-zinc-600 dark:text-zinc-400">
                {group.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="py-2.5 first:pt-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
