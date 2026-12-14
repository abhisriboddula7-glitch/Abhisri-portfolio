import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function About() {
  const { education } = PORTFOLIO_PROFILE;

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-t border-zinc-200/75 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Column: Narrative Bio */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
              About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
              Turning curiosity in data science into practical software.
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
              {PORTFOLIO_PROFILE.aboutBio}
            </p>

            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {PORTFOLIO_PROFILE.aboutExtended}
            </p>

            <div className="pt-4 border-t border-zinc-200/80 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Primary Focus
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">
                  Data Science & AI
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Core Language
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">
                  Python & SQL
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Academic Year
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">
                  3rd Year Undergraduate
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Education Dossier */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] p-6 sm:p-8">
              <div className="flex items-center gap-3 text-violet-700 dark:text-violet-300">
                <GraduationCap className="w-5 h-5 shrink-0" />
                <span className="text-sm font-semibold">Education</span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white leading-snug">
                {education.institution}
              </h3>

              <p className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                {education.degree}
              </p>

              <dl className="mt-6 pt-6 border-t border-zinc-200/80 dark:border-white/10 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-sm text-zinc-500 dark:text-zinc-400">
                    Current Standing
                  </dt>
                  <dd className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {education.yearOfStudy}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-sm text-zinc-500 dark:text-zinc-400">
                    Expected Graduation
                  </dt>
                  <dd className="font-mono tabular-nums text-sm font-semibold text-zinc-900 dark:text-white">
                    {education.graduationYear}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-sm text-zinc-500 dark:text-zinc-400">
                    Cumulative CGPA
                  </dt>
                  <dd className="font-mono tabular-nums text-lg font-bold text-violet-700 dark:text-violet-300">
                    {education.cgpa}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
