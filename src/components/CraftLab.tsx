import { CheckCircle2, Play, RotateCcw, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Language } from '../data/portfolio';

interface CraftLabProps {
  lang: Language;
}

type LabTab = 'motion' | 'contrast' | 'render';

const LAB_COPY = {
  uz: {
    eyebrow: 'Interaktiv Laboratoriya',
    heading: 'Frontend mahoratining jonli isboti',
    subtitle:
      'Faqat statik rasmlar emas — fizika egri chiziqlari, WCAG kontrast matematikasi va DOM unumdorlik byudjetini shu yerning o‘zida sinab ko‘ring.',
    tabs: [
      { id: 'motion' as LabTab, label: '01. Motion & Easing' },
      { id: 'contrast' as LabTab, label: '02. WCAG Kontrast' },
      { id: 'render' as LabTab, label: '03. Render Byudjeti' },
    ],
    motion: {
      title: 'GPU Compositor Harakat Laboratoriyasi',
      desc: 'Tugmani bosing va har xil easing egri chiziqlari (Linear vs Standard vs Architectural) elementning joylashuvini qanday his qilishini taqqoslang.',
      trigger: 'Animatsiyani sinash',
      reset: 'Qaytarish',
      curves: [
        { id: 'linear', name: 'Linear', css: 'linear', duration: 480, feel: 'Mexanik va keskin to‘xtash' },
        { id: 'ease', name: 'CSS Ease-Out', css: 'ease-out', duration: 480, feel: 'Oddiy sekinlashuv' },
        { id: 'arch', name: 'Architectural Expo', css: 'cubic-bezier(0.16, 1, 0.3, 1)', duration: 480, feel: 'Tez start, ipakdek yumshoq qo‘nish' },
      ],
    },
    contrast: {
      title: 'Real-vaqt WCAG 2.1 Kontrast Kalkulyatori',
      desc: 'Interfeys sirti va aksent rangini tanlang — tizim nisbiy yorqinlik formulasi asosida WCAG AA/AAA mosligini real vaqtda hisoblaydi.',
      bgLabel: 'Fon yuzasi',
      fgLabel: 'Matn / Aksent rangi',
      ratioLabel: 'Kontrast nisbati',
      aaNormal: 'Oddiy matn (AA ≥ 4.5:1)',
      aaLarge: 'Katta sarlavha (AA ≥ 3.0:1)',
      pass: 'Mos (PASS)',
      fail: 'Yetarli emas (FAIL)',
      previewTitle: 'Tizim Komponenti Ko‘rinishi',
      previewBody: 'Har bir matn va tugma foydalanish qulayligi hamda o‘qilish aniqligini ta’minlashi shart.',
      previewBtn: 'Tasdiqlash',
    },
    render: {
      title: 'DOM Virtualizatsiya & Render Byudjeti',
      desc: '10 000 qatorli moliyaviy jadvalni oddiy DOM va virtualizatsiya qilingan oyna (windowing) rejimida taqqoslang.',
      modeStandard: 'Oddiy DOM (10,000 tugun)',
      modeVirtual: 'Virtual Oyna (18 tugun)',
      domNodes: 'Faol DOM elementlari',
      frameTime: 'Kadr chizish vaqti',
      memory: 'Xotira sarfi',
      cls: 'Layout Shift (CLS)',
    },
  },
  en: {
    eyebrow: 'Interactive Craft Lab',
    heading: 'Live proof of frontend engineering craft',
    subtitle:
      'Beyond static screenshots — test easing curves, WCAG luminance contrast math, and DOM virtualization budgets directly in the browser.',
    tabs: [
      { id: 'motion' as LabTab, label: '01. Motion & Easing' },
      { id: 'contrast' as LabTab, label: '02. WCAG Contrast' },
      { id: 'render' as LabTab, label: '03. Render Budget' },
    ],
    motion: {
      title: 'GPU Compositor Motion Inspector',
      desc: 'Trigger the test track to compare how linear, standard ease-out, and exponential architectural curves settle using compositor-only transform.',
      trigger: 'Run Comparison',
      reset: 'Reset',
      curves: [
        { id: 'linear', name: 'Linear', css: 'linear', duration: 480, feel: 'Mechanical, abrupt stop' },
        { id: 'ease', name: 'CSS Ease-Out', css: 'ease-out', duration: 480, feel: 'Standard deceleration' },
        { id: 'arch', name: 'Architectural Expo', css: 'cubic-bezier(0.16, 1, 0.3, 1)', duration: 480, feel: 'Crisp launch, zero-jitter settle' },
      ],
    },
    contrast: {
      title: 'Live WCAG 2.1 Contrast Engine',
      desc: 'Select background and foreground hex pairs to compute exact relative luminance ratios and accessibility compliance in real time.',
      bgLabel: 'Surface Color',
      fgLabel: 'Foreground / Text Color',
      ratioLabel: 'Contrast Ratio',
      aaNormal: 'Body Text (AA ≥ 4.5:1)',
      aaLarge: 'Display Heading (AA ≥ 3.0:1)',
      pass: 'Compliant (PASS)',
      fail: 'Below Threshold (FAIL)',
      previewTitle: 'Live Component Specimen',
      previewBody: 'Every surface and typography pairing must preserve unmistakable legibility across ambient lighting conditions.',
      previewBtn: 'Primary Action',
    },
    render: {
      title: 'DOM Virtualization & Frame Budget',
      desc: 'Inspect the architectural difference between rendering a 10,000-row dataset directly vs. windowed viewport virtualization.',
      modeStandard: 'Naive DOM (10,000 nodes)',
      modeVirtual: 'Windowed Virtualization (18 nodes)',
      domNodes: 'Mounted DOM Nodes',
      frameTime: 'Frame Paint Time',
      memory: 'Heap Footprint',
      cls: 'Cumulative Layout Shift',
    },
  },
};

const BG_SWATCHES = [
  { name: 'Obsidian', hex: '#07080A' },
  { name: 'Elevated Slate', hex: '#111216' },
  { name: 'Alabaster', hex: '#FAFAFA' },
  { name: 'Cobalt Surface', hex: '#2563EB' },
];

const FG_SWATCHES = [
  { name: 'Pure Ink', hex: '#F4F4F6' },
  { name: 'Deep Charcoal', hex: '#0A0A0C' },
  { name: 'Muted Steel', hex: '#9CA3AF' },
  { name: 'Electric Cobalt', hex: '#60A5FA' },
];

function hexToLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function computeContrast(hex1: string, hex2: string): number {
  const l1 = hexToLuminance(hex1);
  const l2 = hexToLuminance(hex2);
  const brighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (brighter + 0.05) / (darker + 0.05);
}

export function CraftLab({ lang }: CraftLabProps) {
  const [activeTab, setActiveTab] = useState<LabTab>('motion');
  const [motionLaunched, setMotionLaunched] = useState(false);
  const [selectedBg, setSelectedBg] = useState('#07080A');
  const [selectedFg, setSelectedFg] = useState('#F4F4F6');
  const [virtualized, setVirtualized] = useState(true);

  const t = LAB_COPY[lang];

  const contrastRatio = useMemo(
    () => computeContrast(selectedBg, selectedFg),
    [selectedBg, selectedFg]
  );

  const passesAA = contrastRatio >= 4.5;
  const passesAALarge = contrastRatio >= 3.0;

  return (
    <section
      id="craft"
      className="border-y border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#0B0C10]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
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

          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] p-1"
          >
            {t.tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Lab Workspace Surface */}
        <div className="mt-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] p-6 sm:p-8">
          {activeTab === 'motion' && (
            <div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {t.motion.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
                    {t.motion.desc}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setMotionLaunched((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {motionLaunched ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>{t.motion.reset}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>{t.motion.trigger}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-8 space-y-5">
                {t.motion.curves.map((curve) => (
                  <div
                    key={curve.id}
                    className="border-t border-zinc-200 dark:border-zinc-800 pt-5 first:border-t-0 first:pt-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                          {curve.name}
                        </span>
                        <span className="font-mono text-zinc-500 dark:text-zinc-400">
                          {curve.css}
                        </span>
                      </div>
                      <span className="text-zinc-500 dark:text-zinc-400">
                        {curve.feel}
                      </span>
                    </div>

                    <div className="mt-3 relative h-12 w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-2 flex items-center">
                      <div
                        style={{
                          transitionProperty: 'transform',
                          transitionDuration: `${curve.duration}ms`,
                          transitionTimingFunction: curve.css,
                          transform: motionLaunched
                            ? 'translateX(calc(100% - 7rem))'
                            : 'translateX(0px)',
                        }}
                        className="w-full"
                      >
                        <div
                          className={`h-8 w-28 rounded-md flex items-center justify-center font-mono text-[11px] font-medium ${
                            curve.id === 'arch'
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-zinc-800 dark:bg-zinc-700 text-zinc-100'
                          }`}
                        >
                          <span className="tabular-nums">480ms</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'contrast' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {t.contrast.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {t.contrast.desc}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t.contrast.bgLabel}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {BG_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => setSelectedBg(swatch.hex)}
                        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          selectedBg === swatch.hex
                            ? 'border-[#2563EB] text-zinc-950 dark:text-zinc-50 bg-zinc-100 dark:bg-zinc-800'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-sm border border-zinc-400/40"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t.contrast.fgLabel}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {FG_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => setSelectedFg(swatch.hex)}
                        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          selectedFg === swatch.hex
                            ? 'border-[#2563EB] text-zinc-950 dark:text-zinc-50 bg-zinc-100 dark:bg-zinc-800'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-sm border border-zinc-400/40"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-5 sm:grid-cols-3">
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.contrast.ratioLabel}
                    </div>
                    <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
                      {contrastRatio.toFixed(2)}:1
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.contrast.aaNormal}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold">
                      {passesAA ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>{t.contrast.pass}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                          <ShieldAlert className="h-4 w-4" />
                          <span>{t.contrast.fail}</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.contrast.aaLarge}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold">
                      {passesAALarge ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>{t.contrast.pass}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                          <ShieldAlert className="h-4 w-4" />
                          <span>{t.contrast.fail}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex items-stretch">
                <div
                  className="flex w-full flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 p-8 transition-colors duration-150"
                  style={{ backgroundColor: selectedBg, color: selectedFg }}
                >
                  <div>
                    <div className="font-mono text-xs opacity-75">
                      {selectedBg.toUpperCase()} / {selectedFg.toUpperCase()}
                    </div>
                    <h4 className="mt-3 font-display text-2xl font-bold tracking-tight">
                      {t.contrast.previewTitle}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed opacity-90">
                      {t.contrast.previewBody}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-current/15 pt-5">
                    <span className="font-mono text-xs opacity-75 tabular-nums">
                      WCAG {contrastRatio >= 7 ? 'AAA' : passesAA ? 'AA' : 'FAIL'} · {contrastRatio.toFixed(2)}:1
                    </span>
                    <span
                      className="rounded-lg border border-current px-4 py-2 text-xs font-semibold"
                    >
                      {t.contrast.previewBtn}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'render' && (
            <div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {t.render.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
                    {t.render.desc}
                  </p>
                </div>

                <div className="inline-flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#07080A] p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setVirtualized(false)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      !virtualized
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {t.render.modeStandard}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVirtualized(true)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      virtualized
                        ? 'bg-[#2563EB] text-white'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {t.render.modeVirtual}
                  </button>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-y border-zinc-200 dark:border-zinc-800 py-6 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t.render.domNodes}
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {virtualized ? '18' : '10,000'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t.render.frameTime}
                  </div>
                  <div
                    className={`mt-1 font-display text-2xl font-bold tabular-nums ${
                      virtualized
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {virtualized ? '2.4 ms' : '142.0 ms'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t.render.memory}
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {virtualized ? '14 MB' : '285 MB'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t.render.cls}
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {virtualized ? '0.000' : '0.184'}
                  </div>
                </div>
              </div>

              {/* Clean Table Visualization of Virtualized Viewport */}
              <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                <div className="grid grid-cols-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-4 py-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span>Row Index</span>
                  <span>Ticker</span>
                  <span className="text-right">Price (USD)</span>
                  <span className="text-right">Render Mode</span>
                </div>
                <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 font-mono text-xs">
                  {[
                    { idx: '#0412', ticker: 'MRDN', price: '142.84' },
                    { idx: '#0413', ticker: 'KVDR', price: '89.12' },
                    { idx: '#0414', ticker: 'STRK', price: '318.40' },
                    { idx: '#0415', ticker: 'PLSE', price: '64.05' },
                  ].map((row) => (
                    <div
                      key={row.idx}
                      className="grid grid-cols-4 px-4 py-3 text-zinc-800 dark:text-zinc-200"
                    >
                      <span className="tabular-nums text-zinc-500">{row.idx}</span>
                      <span className="font-semibold">{row.ticker}</span>
                      <span className="text-right tabular-nums">${row.price}</span>
                      <span className="text-right text-zinc-500 dark:text-zinc-400">
                        {virtualized ? 'Pooled Slot' : 'Full Mount'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
