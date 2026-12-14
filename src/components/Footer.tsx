import { ArrowUp, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { SocialLinks, ThemeMode } from '../types/portfolio';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  socialLinks: SocialLinks;
}

export function Footer({ theme, onToggleTheme, socialLinks }: FooterProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-zinc-200/80 dark:border-white/10 bg-white dark:bg-[#09090D] py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              Abhisri
            </a>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              B.Tech Computer Science (Data Science) · Vignan's Institute of Technology & Management for Women
            </p>
            <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
              © {new Date().getFullYear()} Abhisri. Built with React, TypeScript & Tailwind CSS.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600 dark:text-zinc-300">
            <a href="#about" className="hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
              Projects
            </a>
            <a href="#certifications" className="hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
              Certifications
            </a>
            <a href="#resume" className="hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
              Resume
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              className="hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
            >
              Email
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/15 hover:border-violet-400 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-violet-600" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* Back to top floating button (positioned left of floating assistant) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-5 left-5 z-30 w-10 h-10 rounded-full border border-zinc-200/90 dark:border-white/15 bg-white/90 dark:bg-[#14141F]/90 glass-surface text-zinc-800 dark:text-zinc-100 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300 shadow-md flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
