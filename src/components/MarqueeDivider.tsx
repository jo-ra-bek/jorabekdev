import { Language, MARQUEE_ITEMS } from '../data/portfolio';

interface MarqueeDividerProps {
  lang: Language;
}

export function MarqueeDivider({ lang }: MarqueeDividerProps) {
  const phrase = MARQUEE_ITEMS[lang];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/60 dark:bg-[#0D0E12] py-3.5 select-none"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 pr-8 text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
            <span>{phrase}</span>
            <span className="text-zinc-300 dark:text-zinc-700">·</span>
            <span>{phrase}</span>
            <span className="text-zinc-300 dark:text-zinc-700">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
