import { ArrowUp, Check, Copy, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Language, PROFILE, TESTIMONIALS } from '../data/portfolio';

interface ContactSectionProps {
  lang: Language;
}

const CONTACT_COPY = {
  uz: {
    testimonialsEyebrow: 'Hamkorlar Fikri',
    testimonialsHeading: 'Natija bergan muhandislik hamkorligi',
    eyebrow: 'Aloqa va Hamkorlik',
    heading: 'Keling, navbatdagi kuchli mahsulotni birga quramiz',
    subtitle:
      'To‘liq vaqtli Senior/Staff Frontend roli, dizayn tizimi arxitekturasi yoki murakkab veb-ilova loyihalari uchun ochiqman.',
    copyEmail: 'Emailni nusxalash',
    copied: 'Nusxalandi',
    form: {
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Jasur Toshmatov',
      emailLabel: 'Elektron pochta',
      emailPlaceholder: 'siz@kompaniya.uz',
      scopeLabel: 'Loyiha yo‘nalishi',
      scopes: [
        'Web Platforma / SaaS',
        'Dizayn Tizimi Arxitekturasi',
        'Unumdorlik Auditi',
        'Doimiy Jamoaviy Ish',
      ],
      messageLabel: 'Loyiha haqida qisqacha',
      messagePlaceholder: 'Maqsad, muddat va asosiy vazifalarni yozing...',
      submit: 'Xabar yuborish',
      successTitle: 'Xabaringiz qabul qilindi',
      successDesc: 'Murojaatingiz uchun rahmat. Odatda 24 soat ichida javob beraman.',
      sendAnother: 'Yana xabar yuborish',
      errorRequired: 'Iltimos, ism, to‘g‘ri email va xabar matnini kiriting.',
    },
    footerCopy: 'Barcha huquqlar himoyalangan.',
    backToTop: 'Yuqoriga',
  },
  en: {
    testimonialsEyebrow: 'Engineering Endorsements',
    testimonialsHeading: 'Outcomes backed by engineering leadership',
    eyebrow: 'Contact & Collaboration',
    heading: 'Let’s build your next high-impact web product',
    subtitle:
      'Open to Senior/Staff Frontend Engineering roles, design system architecture engagements, and high-craft product builds.',
    copyEmail: 'Copy Email',
    copied: 'Copied',
    form: {
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., Alex Morgan',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      scopeLabel: 'Engagement Scope',
      scopes: [
        'Web Platform / SaaS',
        'Design System Architecture',
        'Performance Engineering',
        'Full-Time Role',
      ],
      messageLabel: 'Project Details',
      messagePlaceholder: 'Share goals, timeline, and technical context...',
      submit: 'Send Message',
      successTitle: 'Message received',
      successDesc: 'Thank you for reaching out. I typically respond within 24 hours.',
      sendAnother: 'Send another message',
      errorRequired: 'Please enter your name, a valid email address, and a message.',
    },
    footerCopy: 'All rights reserved.',
    backToTop: 'Back to top',
  },
};

export function ContactSection({ lang }: ContactSectionProps) {
  const t = CONTACT_COPY[lang];
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(t.form.scopes[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !emailValid || !message.trim()) {
      setError(t.form.errorRequired);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#0B0C10]"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          {/* Attributable Testimonials Row */}
          <div>
            <p className="text-xs font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
              {t.testimonialsEyebrow}
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {t.testimonialsHeading}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((item, idx) => (
                <blockquote
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] p-6 sm:p-8"
                >
                  <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
                    “{item.quote[lang]}”
                  </p>
                  <footer className="mt-6 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                    <div className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                      {item.author}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {item.role[lang]} · {item.organization}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Contact & Inquiry Split */}
          <div className="mt-20 grid grid-cols-1 gap-12 border-t border-zinc-200 dark:border-zinc-800 pt-16 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
                  {t.eyebrow}
                </p>
                <h2
                  className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                  {t.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] px-4 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] px-3.5 py-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-10 flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-950 dark:hover:text-zinc-50 underline-offset-4 hover:underline"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-950 dark:hover:text-zinc-50 underline-offset-4 hover:underline"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-950 dark:hover:text-zinc-50 underline-offset-4 hover:underline"
                >
                  Telegram
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111216] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                      {t.form.successTitle}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
                      {t.form.successDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-6 inline-flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      {t.form.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          {t.form.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t.form.namePlaceholder}
                          className="mt-2 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-[#2563EB] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          {t.form.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={t.form.emailPlaceholder}
                          className="mt-2 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-[#2563EB] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        {t.form.scopeLabel}
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {t.form.scopes.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setScope(item)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              scope === item
                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {t.form.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.form.messagePlaceholder}
                        className="mt-2 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#07080A] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.form.submit}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800/80 bg-[#FAFAFA] dark:bg-[#07080A]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. {t.footerCopy}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </>
  );
}
