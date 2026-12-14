import { ArrowUpRight, ExternalLink, FolderCode, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectsProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem, openLinkEditor?: boolean) => void;
}

export function Projects({ projects, onSelectProject }: ProjectsProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-t border-zinc-200/75 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
              Selected Projects
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
              Built for practical workflows and interactive experiences.
            </h2>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
            Click any project to inspect architecture highlights or configure repository and live demo links.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => {
            const imgBroken = failedImages[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] overflow-hidden transition-colors duration-200 hover:border-violet-400/60 dark:hover:border-violet-500/40"
              >
                {/* Project Screenshot */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project, false)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-[#181822] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  {!imgBroken ? (
                    <img
                      src={project.screenshot}
                      alt={`${project.title} preview`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-violet-100 via-zinc-100 to-purple-50 dark:from-[#1A1628] dark:via-[#111118] dark:to-[#1F1633]">
                      <FolderCode className="w-8 h-8 text-violet-600 dark:text-violet-400" />
                      <p className="mt-2 font-display text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                        {project.title}
                      </p>
                    </div>
                  )}
                </button>

                {/* Card Content */}
                <div className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {project.category} · {project.year}
                    </p>

                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project, false)}
                        className="text-left hover:text-violet-700 dark:hover:text-violet-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-sm"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-200/75 dark:border-white/10 space-y-4">
                    {/* Unboxed tech stack metadata */}
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project, false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:underline whitespace-nowrap"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-white/15 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400 transition-colors whitespace-nowrap"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onSelectProject(project, true)}
                            title="Add GitHub URL"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-white/15 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-400 transition-colors whitespace-nowrap"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </button>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-950 dark:bg-violet-600 text-white text-xs font-medium hover:bg-violet-700 transition-colors whitespace-nowrap"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onSelectProject(project, true)}
                            title="Add Live Demo URL"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-950/90 dark:bg-white/10 text-white text-xs font-medium hover:bg-violet-600 transition-colors whitespace-nowrap"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
