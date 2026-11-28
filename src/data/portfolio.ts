export type Language = 'uz' | 'en';
export type ProjectCategory = 'all' | 'web' | 'systems' | 'interactive';

export interface LocalizedText {
  uz: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  client: string;
  summary: LocalizedText;
  stack: string[];
  image?: string;
  featured?: boolean;
  metrics: {
    label: LocalizedText;
    value: string;
  }[];
  challenge: LocalizedText;
  architecture: LocalizedText;
  outcome: LocalizedText;
  liveUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  period: string;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
}

export interface TestimonialItem {
  quote: LocalizedText;
  author: string;
  role: LocalizedText;
  organization: string;
}

export const PROFILE = {
  name: 'Jorabek Yoldoshev',
  email: 'hello@jorabek.dev',
  location: {
    uz: 'Toshkent · Senior Frontend Muhandis',
    en: 'Tashkent · Senior Frontend Engineer',
  },
  heroImage: '/src/assets/images/hero_developer_workspace_1795883215109.jpg',
  heroCaption: {
    uz: 'Arxitektura studiyasi, Toshkent · Aniq tipografiya va tezkor interfeyslar',
    en: 'Engineering Studio, Tashkent · Precision typography & high-speed interfaces',
  },
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  telegram: 'https://t.me',
};

export const HERO_COPY = {
  headline: {
    uz: 'Tezkor, aniq va ta’sirli veb-interfeyslar muhandisligi.',
    en: 'Engineering fast, precise, and resilient web interfaces.',
  },
  subheadline: {
    uz: 'Murakkab moliyaviy platformalar, kengaytiriladigan dizayn tizimlari va 60 kadr/s tezlikdagi interaktiv veb-mahsulotlarni React, TypeScript va zamonaviy brauzer APIlari asosida loyihalayman.',
    en: 'I architect complex financial platforms, scalable design systems, and 60fps interactive web applications built with React, TypeScript, and modern browser APIs.',
  },
  primaryCta: {
    uz: 'Loyihalarni ko‘rish',
    en: 'Explore Selected Works',
  },
  secondaryCta: {
    uz: 'Buyruqlar paneli',
    en: 'Command Palette',
  },
  metrics: [
    {
      value: '6+ yil',
      enValue: '6+ yrs',
      label: {
        uz: 'Production frontend arxitekturasi va UI muhandisligi',
        en: 'Production frontend architecture & UI engineering',
      },
    },
    {
      value: '34+',
      enValue: '34+',
      label: {
        uz: 'Ishga tushirilgan veb-ilova va dizayn tizimlari (2020–2026)',
        en: 'Shipped web apps and design systems (2020–2026)',
      },
    },
    {
      value: '99/100',
      enValue: '99/100',
      label: {
        uz: 'So‘nggi 12 ta relizda o‘rtacha Lighthouse unumdorligi',
        en: 'Median Lighthouse performance across last 12 releases',
      },
    },
    {
      value: '1.8M+',
      enValue: '1.8M+',
      label: {
        uz: 'Yaratilgan mahsulotlarning oylik faol foydalanuvchilari',
        en: 'Monthly active users across shipped platforms',
      },
    },
  ],
};

export const MARQUEE_ITEMS: LocalizedText = {
  uz: 'tanlangan ishlar · dizayn tizimlari · interaktiv interfeyslar · veb unumdorligi · type-safe arxitektura',
  en: 'selected works · design systems · interactive interfaces · web performance · type-safe architecture',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meridian-analytics',
    title: 'Meridian Institutional Analytics',
    category: 'web',
    categoryLabel: {
      uz: 'Moliyaviy Veb-Platforma',
      en: 'Financial Web Platform',
    },
    year: '2026',
    client: 'Meridian Capital',
    featured: true,
    image: '/src/assets/images/project_fintech_platform_1795883215736.jpg',
    stack: ['React 19', 'TypeScript', 'WebSockets', 'Canvas Charts'],
    summary: {
      uz: 'Real vaqt rejimidagi institutsional portfel tahlili, 120 000+ qatorli virtual jadvallar va sub-16ms grafik yangilanishi.',
      en: 'Real-time institutional portfolio analytics featuring 120,000+ row virtualized tables and sub-16ms chart updates.',
    },
    metrics: [
      {
        label: { uz: 'Birinchi yuklanish (LCP)', en: 'Largest Contentful Paint' },
        value: '0.84s',
      },
      {
        label: { uz: 'Jadval skroll tezligi', en: 'Table Scroll Frame Rate' },
        value: '60 fps',
      },
      {
        label: { uz: 'Bundle hajmi qisqarishi', en: 'Bundle Size Reduction' },
        value: '-42%',
      },
    ],
    challenge: {
      uz: 'Mavjud terminal ilovasi bir vaqtning o‘zida 50 ta WebSocket oqimini qabul qilganda brauzer asosiy oqimini bloklab qo‘yar va foydalanuvchi harakatlarida 400ms gacha kechikish yuzaga kelardi.',
      en: 'The legacy terminal blocked the main browser thread when ingesting 50 concurrent WebSocket streams, causing up to 400ms input latency during market spikes.',
    },
    architecture: {
      uz: 'Ma’lumotlarni normalizatsiya qilish va agregatsiya qilish jarayonini Web Worker oqimiga ko‘chirdik, SharedArrayBuffer va requestAnimationFrame batching orqali UI qayta chizilishini sinxronlashtirdik.',
      en: 'Offloaded stream normalization and rolling aggregations into a dedicated Web Worker, paired with requestAnimationFrame batching and canvas-backed time-series rendering.',
    },
    outcome: {
      uz: 'Relizdan keyingi 3 oy ichida savdo tahlilchilarining kunlik vazifa bajarish tezligi 38% ga oshdi va xotira sarfi 310 MB dan 95 MB gacha tushirildi.',
      en: 'Within 3 months of launch, analyst workflow throughput improved by 38% while client memory footprint dropped from 310 MB to 95 MB.',
    },
    liveUrl: 'https://example.com/meridian',
    repoUrl: 'https://github.com',
  },
  {
    id: 'kvadrat-design-system',
    title: 'Kvadrat Design System',
    category: 'systems',
    categoryLabel: {
      uz: 'Dizayn Tizimi & UI Kutubxona',
      en: 'Design System & UI Library',
    },
    year: '2025',
    client: 'Kvadrat Cloud',
    image: '/src/assets/images/project_design_system_1795883215087.jpg',
    stack: ['TypeScript', 'Radix Primitives', 'Tailwind CSS v4', 'Storybook'],
    summary: {
      uz: '14 ta mahsulot jamoasini birlashtirgan 65+ WCAG AA standartidagi komponentlar, avtomatik Figma token sinxronizatsiyasi.',
      en: 'Unified 65+ WCAG AA accessible components across 14 product squads with automated Figma-to-CSS token pipelines.',
    },
    metrics: [
      {
        label: { uz: 'UI ishlab chiqish tezligi', en: 'UI Delivery Velocity' },
        value: '2.4x',
      },
      {
        label: { uz: 'Accessibility mosligi', en: 'Accessibility Compliance' },
        value: '100% AA',
      },
      {
        label: { uz: 'Gzipped yadro hajmi', en: 'Core Gzipped Footprint' },
        value: '18.4 KB',
      },
    ],
    challenge: {
      uz: 'Kompaniyadagi 14 ta alohida veb-ilova turlicha tugmalar, modallar va rang tokenlaridan foydalangani sababli UX nomuvofiqligi va kod takrorlanishi yuqori edi.',
      en: 'Fourteen independent web products maintained divergent button, modal, and color implementations, creating inconsistent UX and duplicated maintenance effort.',
    },
    architecture: {
      uz: 'Headless primitivlar ustiga qurilgan polimorf komponentlar API, CSS custom properties asosidagi tema arxitekturasi va CI/CD bosqichida vizual regressiya testlari joriy qilindi.',
      en: 'Built composable polymorphic primitives with zero-runtime CSS custom property tokens, automated Figma token sync, and Playwright visual regression gates in CI.',
    },
    outcome: {
      uz: '6 oy ichida yangi funksiyalarni UI qismini yig‘ish vaqti 2.4 barobar tezlashdi va frontend CSS hajmi o‘rtacha 54% ga kamaydi.',
      en: 'Cut new feature UI assembly time by 2.4x within 6 months and reduced average product CSS payload by 54%.',
    },
    liveUrl: 'https://example.com/kvadrat',
    repoUrl: 'https://github.com',
  },
  {
    id: 'noa-spatial-configurator',
    title: 'Noa Spatial Configurator',
    category: 'interactive',
    categoryLabel: {
      uz: 'Interaktiv Konfigurator',
      en: 'Interactive Configurator',
    },
    year: '2025',
    client: 'Element Atelier',
    image: '/src/assets/images/project_spatial_commerce_1795883216231.jpg',
    stack: ['React', 'Three.js', 'State Machines', 'Motion'],
    summary: {
      uz: 'Modulli mebellarni real vaqtda material, o‘lcham va yorug‘lik bo‘yicha yig‘ish va narxni hisoblash studiyasi.',
      en: 'Real-time modular furniture configurator with material switching, spatial constraints, and instant pricing telemetry.',
    },
    metrics: [
      {
        label: { uz: 'Konversiya o‘sishi', en: 'Checkout Conversion Lift' },
        value: '+31%',
      },
      {
        label: { uz: 'Tekstura yuklanishi', en: 'Asset Decode Time' },
        value: '210ms',
      },
      {
        label: { uz: 'Mobil FPS barqarorligi', en: 'Mobile Frame Stability' },
        value: '58–60 fps',
      },
    ],
    challenge: {
      uz: 'Yuqori aniqlikdagi PBR teksturalar mobil brauzerlarda xotira limitidan oshib, sahifa yopilib qolishiga sabab bo‘lardi.',
      en: 'High-resolution PBR material textures previously exhausted mobile browser GPU memory limits and triggered tab crashes on iOS Safari.',
    },
    architecture: {
      uz: 'KTX2/Basis Universal tekstura siqish formati, deterministik state-machine orqali modul bog‘lanish qoidalari va progressiv LOD yuklash tizimi yaratildi.',
      en: 'Implemented KTX2/Basis Universal GPU texture compression, finite state-machine snap validation, and progressive level-of-detail streaming.',
    },
    outcome: {
      uz: 'Qayta ishlashdan keyingi dastlabki chorakda mobil buyurtmalar konversiyasi 31% ga oshdi va sessiya davomiyligi 2.1 barobar uzaydi.',
      en: 'Mobile checkout conversion rose 31% in the first quarter post-launch while average interactive session duration doubled.',
    },
    liveUrl: 'https://example.com/noa',
    repoUrl: 'https://github.com',
  },
  {
    id: 'struktura-vector-studio',
    title: 'Struktura Editorial Canvas',
    category: 'interactive',
    categoryLabel: {
      uz: 'Hamkorlikdagi Kanvas',
      en: 'Collaborative Canvas',
    },
    year: '2024',
    client: 'Struktura Labs',
    image: '/src/assets/images/project_realtime_collab_1795883216374.jpg',
    stack: ['TypeScript', 'CRDT (Yjs)', 'HTML5 Canvas', 'WebRTC'],
    summary: {
      uz: 'Ko‘p foydalanuvchili vektor va maket muharriri: oflayn ishlash, CRDT sinxronizatsiya va cheksiz zoom.',
      en: 'Multiplayer editorial layout & vector canvas featuring offline-first CRDT sync, magnetic snap guides, and infinite zoom.',
    },
    metrics: [
      {
        label: { uz: 'Bir vaqtdagi kursorlar', en: 'Concurrent Cursors' },
        value: '100+',
      },
      {
        label: { uz: 'Sinxronizatsiya kechikishi', en: 'Sync Propagation' },
        value: '< 28ms',
      },
      {
        label: { uz: 'Oflayn tiklanish', en: 'Offline Conflict Rate' },
        value: '0%',
      },
    ],
    challenge: {
      uz: 'Bir hujjatda 20 dan ortiq dizayner ishlaganda DOM elementlari soni ko‘payib, kanvas siljishi sekinlashar edi.',
      en: 'Rendering thousands of interactive layout nodes in standard DOM caused severe layout thrashing when 20+ editors collaborated simultaneously.',
    },
    architecture: {
      uz: 'Spatial R-Tree indekslash, offscreen canvas keshlash hamda Yjs CRDT protokoli orqali konfliktsiz mahalliy-birinchi (local-first) holat boshqaruvi qurildi.',
      en: 'Engineered an R-Tree spatial index with offscreen canvas tile caching and Yjs CRDT state synchronization for conflict-free local-first editing.',
    },
    outcome: {
      uz: 'Platforma 12 000+ haftalik faol dizayn jamoalari tomonidan ishlatilib, 99.98% sinxronizatsiya barqarorligini ko‘rsatdi.',
      en: 'Adopted by 12,000+ weekly active design teams with 99.98% conflict-free synchronization reliability.',
    },
    liveUrl: 'https://example.com/struktura',
    repoUrl: 'https://github.com',
  },
  {
    id: 'pulse-perf-suite',
    title: 'Pulse Core Web Vitals Studio',
    category: 'systems',
    categoryLabel: {
      uz: 'Muhandislik Diagnostika Vositası',
      en: 'Performance Engineering Suite',
    },
    year: '2024',
    client: 'Open Source',
    stack: ['TypeScript', 'PerformanceObserver', 'Vite Plugin', 'AST'],
    summary: {
      uz: 'CI/CD jarayonida INP, CLS va keraksiz React qayta-renderlarini avtomatik aniqlovchi ochiq kodli tahlil to‘plami.',
      en: 'Open-source Vite & runtime diagnostics toolkit detecting INP regressions, layout shifts, and redundant React re-renders in CI.',
    },
    metrics: [
      {
        label: { uz: 'GitHub Yulduzlari', en: 'GitHub Stars' },
        value: '2,400+',
      },
      {
        label: { uz: 'Runtime ta’siri', en: 'Runtime Overhead' },
        value: '< 1.2 KB',
      },
      {
        label: { uz: 'Haftalik yuklanishlar', en: 'Weekly NPM Installs' },
        value: '18.5K',
      },
    ],
    challenge: {
      uz: 'Jamoalar ko‘pincha Core Web Vitals pasayishini faqat mahsulot productionga chiqqandan keyin payqardi.',
      en: 'Product teams frequently discovered Core Web Vitals regressions only after deployment rather than during pull request reviews.',
    },
    architecture: {
      uz: 'Build bosqichida AST tahlili orqali og‘ir importlarni belgilovchi Vite plagini va brauzerda PerformanceObserver API asosidagi engil telemetriya moduli yozildi.',
      en: 'Created a static AST Vite analyzer flagging heavy barrel imports alongside a <1.2 KB PerformanceObserver runtime hook.',
    },
    outcome: {
      uz: 'O‘nlab kompaniyalar CI quvuriga integratsiya qilib, production INP ko‘rsatkichlarini 200ms dan pastda barqaror ushlab turishga erishdi.',
      en: 'Integrated into dozens of engineering CI pipelines, helping teams keep production INP consistently below 200ms.',
    },
    liveUrl: 'https://example.com/pulse',
    repoUrl: 'https://github.com',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2024 — Hozir',
    role: {
      uz: 'Staff / Senior Frontend Arxitektor',
      en: 'Staff / Senior Frontend Architect',
    },
    company: 'Meridian Financial Tech',
    location: { uz: 'Toshkent / Masofaviy', en: 'Tashkent / Remote' },
    highlights: [
      {
        uz: '18 nafar frontend muhandisdan iborat 3 ta mahsulot jamoasida texnik standartlar va React 19 arxitekturasiga rahbarlik qildim.',
        en: 'Led frontend architecture and React 19 standards across 3 product squads (18 engineers).',
      },
      {
        uz: 'Real-time analitik platformada Core Web Vitals (LCP 0.84s, INP 42ms) ko‘rsatkichlarini 99/100 darajasiga olib chiqdim.',
        en: 'Drove Core Web Vitals to 99/100 (0.84s LCP, 42ms INP) on high-frequency financial dashboards.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Web Workers', 'Tailwind CSS'],
  },
  {
    period: '2022 — 2024',
    role: {
      uz: 'Lead UI & Design Systems Muhandisi',
      en: 'Lead UI & Design Systems Engineer',
    },
    company: 'Kvadrat Cloud',
    location: { uz: 'Toshkent', en: 'Tashkent' },
    highlights: [
      {
        uz: 'Noldan 65+ komponentli Kvadrat Design System kutubxonasini yaratdim va 14 ta ilovaga joriy etdim.',
        en: 'Architected the 65+ component Kvadrat Design System from scratch and drove adoption across 14 web apps.',
      },
      {
        uz: 'Avtomatlashtirilgan WCAG AA va Playwright vizual testlari orqali UI xatolarini 62% ga kamaytirdim.',
        en: 'Reduced UI visual regressions by 62% via automated WCAG AA checks and Playwright screenshot diffing.',
      },
    ],
    stack: ['TypeScript', 'Radix UI', 'Storybook', 'Playwright'],
  },
  {
    period: '2020 — 2022',
    role: {
      uz: 'Frontend Developer',
      en: 'Frontend Developer',
    },
    company: 'UzDigital Studio',
    location: { uz: 'Toshkent', en: 'Tashkent' },
    highlights: [
      {
        uz: 'E-commerce va SaaS mijozlari uchun yuqori konversiyali veb-ilova va interaktiv 3D/Canvas mahsulot vitrinalarini ishlab chiqdim.',
        en: 'Built high-conversion e-commerce storefronts and interactive WebGL product showcases for enterprise clients.',
      },
      {
        uz: 'Sahifa yuklanish tezligini optimallashtirish hisobiga asosiy mijoz portallarida organik trafikni 45% ga oshirishga hissa qo‘shdim.',
        en: 'Contributed to +45% organic traffic growth via systematic code-splitting and image optimization.',
      },
    ],
    stack: ['React', 'Next.js', 'Three.js', 'Motion'],
  },
];

export const STACK_GROUPS = [
  {
    title: { uz: 'Asosiy Arxitektura', en: 'Core Architecture' },
    items: ['TypeScript 5+', 'React 19 / Next.js', 'State Machines (XState)', 'Web Workers & SharedArrayBuffer', 'REST / GraphQL / WebSockets'],
  },
  {
    title: { uz: 'UI, Dizayn Tizimlari & Motion', en: 'UI, Systems & Motion' },
    items: ['Tailwind CSS v4', 'Radix / Aria Primitives', 'Motion & Spring Physics', 'Three.js / HTML5 Canvas', 'WCAG AA Accessibility'],
  },
  {
    title: { uz: 'Unumdorlik & Sifat Nazorati', en: 'Performance & Quality' },
    items: ['Core Web Vitals (LCP, INP, CLS)', 'Vitest & Testing Library', 'Playwright E2E & Visual Diff', 'Vite & AST Bundle Analysis', 'CI/CD Release Gates'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: {
      uz: 'Jorabek bizning eski moliya terminalimizni noldan qayta loyihaladi. Kechikishlar 400ms dan 16ms gacha tushdi va mijozlarimizning kundalik tahlil tezligi sezilarli oshdi.',
      en: 'Jorabek re-architected our trading terminal from the ground up. Input latency dropped from 400ms to under 16ms, directly accelerating daily analyst workflows.',
    },
    author: 'Rustam Qodirov',
    role: { uz: 'Texnik Direktor (CTO)', en: 'Chief Technology Officer' },
    organization: 'Meridian Capital',
  },
  {
    quote: {
      uz: 'Dizayner va muhandis o‘rtasidagi ko‘prikni undan yaxshi quradigan mutaxassis kam. U yaratgan Kvadrat tizimi jamoamiz tezligini ikki barobardan ko‘proqqa oshirdi.',
      en: 'Few engineers bridge design sensibility and systems rigor this cleanly. The Kvadrat library he built more than doubled our product squad delivery velocity.',
    },
    author: 'Elena Volkova',
    role: { uz: 'Mahsulot Dizayni Rahbari', en: 'Head of Product Design' },
    organization: 'Kvadrat Cloud',
  },
];
