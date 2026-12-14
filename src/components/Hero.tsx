import {
  ArrowDownRight,
  Briefcase,
  Camera,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Pencil,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { FACTUAL_STATS, PORTFOLIO_PROFILE } from '../data/portfolio';
import type { SocialLinks, StatMetric, ThemeMode } from '../types/portfolio';

interface HeroProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  portraitUrl: string;
  isCustomPortrait: boolean;
  onUploadPortrait: (file: File) => void;
  onResetPortrait: () => void;
  socialLinks: SocialLinks;
  onOpenLinksEditor: (highlightField?: 'github' | 'linkedin' | 'email') => void;
  onDownloadResume: () => void;
}

function AnimatedStatValue({ stat }: { stat: StatMetric }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(stat.value);

  useEffect(() => {
    if (!inView) return;
    const duration = 700;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = stat.value * eased;
      setDisplayValue(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, stat.value]);

  const formatted =
    stat.decimals && stat.decimals > 0
      ? displayValue.toFixed(stat.decimals)
      : Math.round(displayValue).toString();

  return (
    <span ref={ref} className="tabular-nums font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
      {formatted}
      {stat.suffix ?? ''}
    </span>
  );
}

export function Hero({
  theme,
  onToggleTheme,
  portraitUrl,
  isCustomPortrait,
  onUploadPortrait,
  onResetPortrait,
  socialLinks,
  onOpenLinksEditor,
  onDownloadResume,
}: HeroProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setImageError(false);
  }, [portraitUrl]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PORTFOLIO_PROFILE.animatedTitles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const currentRole = PORTFOLIO_PROFILE.animatedTitles[titleIndex];

  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Subtle architectural lavender radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[560px] h-[560px] rounded-full bg-violet-400/15 dark:bg-violet-600/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-32 w-[420px] h-[420px] rounded-full bg-purple-300/15 dark:bg-purple-800/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero Utility Strip: Appearance Toggle & Editable Social Profile Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/75 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
            <Briefcase className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
            <span>{PORTFOLIO_PROFILE.availabilityText}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLinksEditor()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200/90 dark:border-white/15 bg-white/70 dark:bg-white/5 text-zinc-700 dark:text-zinc-200 hover:border-violet-400/60 transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
              <span>Edit Profile Links</span>
            </button>

            <div
              role="group"
              aria-label="Color Theme"
              className="inline-flex items-center p-1 rounded-lg bg-zinc-100 dark:bg-white/10 border border-zinc-200/80 dark:border-white/10"
            >
              <button
                type="button"
                onClick={() => theme !== 'light' && onToggleTheme()}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  theme === 'light'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => theme !== 'dark' && onToggleTheme()}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  theme === 'dark'
                    ? 'bg-zinc-900 text-white shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typography, Animated Role, CTAs & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-medium text-violet-700 dark:text-violet-300 tracking-tight mb-4">
                B.Tech Computer Science (Data Science) · Class of 2028
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.08] text-balance">
                {PORTFOLIO_PROFILE.greeting}
              </h1>

              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance bg-gradient-to-r from-zinc-900 via-violet-700 to-purple-600 dark:from-white dark:via-violet-300 dark:to-purple-400 bg-clip-text text-transparent">
                {PORTFOLIO_PROFILE.tagline}
              </h2>

              {/* Smooth Animated Role Line */}
              <div className="mt-6 flex items-center gap-3 text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
                <span className="font-medium text-zinc-500 dark:text-zinc-400 shrink-0">
                  Focus:
                </span>
                <div className="relative h-7 overflow-hidden min-w-[220px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentRole}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="block font-display font-semibold text-zinc-950 dark:text-white whitespace-nowrap"
                    >
                      {currentRole}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Third-year undergraduate at{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {PORTFOLIO_PROFILE.education.institution}
                </span>{' '}
                crafting practical Python applications, relational data workflows, and applied AI solutions.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-zinc-50 dark:hover:bg-white/10 text-zinc-900 dark:text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <Download className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  <span>Download Resume</span>
                </button>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm">
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>{socialLinks.email}</span>
                </a>

                {socialLinks.github ? (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLinksEditor('github')}
                    className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    <span>Add GitHub Link</span>
                  </button>
                )}

                {socialLinks.linkedin ? (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLinksEditor('linkedin')}
                    className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>Add LinkedIn Link</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Profile Portrait Frame with Upload Replacement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] sm:min-h-[400px] rounded-2xl overflow-hidden border border-zinc-200/90 dark:border-white/10 bg-[#ECEAF4] dark:bg-[#14141D] shadow-sm">
              {!imageError ? (
                <img
                  src={portraitUrl}
                  alt="Abhisri — Computer Science (Data Science) student portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-violet-100 via-zinc-100 to-purple-100 dark:from-[#1A1628] dark:via-[#111118] dark:to-[#1E1630]">
                  <span className="font-display text-5xl font-bold text-violet-700 dark:text-violet-300">
                    A
                  </span>
                  <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                    Abhisri
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    Upload a portrait photo below
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient scrim for legible photo controls */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div className="text-white">
                  <p className="font-display text-sm font-semibold leading-tight">
                    Abhisri
                  </p>
                  <p className="text-xs text-zinc-200">
                    CSE (Data Science) · 9.0 CGPA
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        onUploadPortrait(file);
                        e.target.value = '';
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-surface bg-black/55 hover:bg-black/75 text-white text-xs font-medium border border-white/20 transition-colors whitespace-nowrap"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>{isCustomPortrait ? 'Change Photo' : 'Replace Photo'}</span>
                  </button>
                  {isCustomPortrait && (
                    <button
                      type="button"
                      onClick={onResetPortrait}
                      aria-label="Reset to default portrait"
                      title="Reset to default portrait"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg glass-surface bg-black/55 hover:bg-black/75 text-white border border-white/20 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Factual Animated Statistics Row */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {FACTUAL_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-zinc-200/80 dark:border-white/10 bg-white dark:bg-[#111118] p-5 transition-colors duration-200 hover:border-violet-400/50 dark:hover:border-violet-500/40"
            >
              <AnimatedStatValue stat={stat} />
              <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
