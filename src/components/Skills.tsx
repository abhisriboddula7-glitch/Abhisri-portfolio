import { BrainCircuit, Code2, Compass, Database } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';
import type { CertificationItem, ProjectItem, SkillCategoryId } from '../types/portfolio';

interface SkillsProps {
  projects: ProjectItem[];
  certifications: CertificationItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Code2> = {
  programming: Code2,
  data: Database,
  ai: BrainCircuit,
  other: Compass,
};

export function Skills({ projects, certifications, onSelectProject }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryId>('all');
  const [selectedSkill, setSelectedSkill] = useState<string>('Python');

  const visibleGroups = useMemo(() => {
    if (activeCategory === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.id === activeCategory);
  }, [activeCategory]);

  const relatedEvidence = useMemo(() => {
    const query = selectedSkill.toLowerCase();
    const matchedProjects = projects.filter(
      (p) =>
        p.technologies.some((t) => t.toLowerCase().includes(query) || query.includes(t.toLowerCase())) ||
        p.description.toLowerCase().includes(query)
    );
    const matchedCerts = certifications.filter(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.focusArea.toLowerCase().includes(query) ||
        c.credentialNote.toLowerCase().includes(query)
    );
    return { matchedProjects, matchedCerts };
  }, [selectedSkill, projects, certifications]);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-t border-zinc-200/75 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
              Skills & Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
              Core technical stack and analytical strengths.
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-white dark:bg-violet-600 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              All Domains
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === group.id}
                onClick={() => setActiveCategory(group.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  activeCategory === group.id
                    ? 'bg-white dark:bg-violet-600 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {group.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Skill Domain Cards */}
        <div
          className={`mt-10 grid gap-5 ${
            visibleGroups.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      {group.description}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.skills.map((skill) => {
                    const isSelected = selectedSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(skill.name)}
                        className={`text-left rounded-xl px-4 py-3 border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                          isSelected
                            ? 'border-violet-500 bg-violet-50/80 dark:bg-violet-500/15 dark:border-violet-400/60'
                            : 'border-zinc-200/80 dark:border-white/10 bg-zinc-50/60 dark:bg-white/[0.02] hover:border-violet-300 dark:hover:border-violet-500/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
                            {skill.name}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-snug">
                          {skill.focus}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Skill Cross-Reference Strip */}
        <div className="mt-6 rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-[#F4F3F8] dark:bg-[#13131C] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-200/80 dark:border-white/10">
            <p className="text-sm font-semibold text-zinc-950 dark:text-white">
              Where <span className="text-violet-700 dark:text-violet-300">{selectedSkill}</span> appears in this portfolio
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Select any skill above to inspect related projects and credentials
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                Related Projects
              </p>
              {relatedEvidence.matchedProjects.length > 0 ? (
                <div className="space-y-2">
                  {relatedEvidence.matchedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onSelectProject(proj)}
                      className="w-full text-left text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:text-violet-700 dark:hover:text-violet-300 transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{proj.title}</span>
                      <span className="text-xs text-violet-600 dark:text-violet-400 shrink-0">
                        View →
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Applied across coursework and analytical problem-solving tasks.
                </p>
              )}
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                Related Certifications
              </p>
              {relatedEvidence.matchedCerts.length > 0 ? (
                <ul className="space-y-2">
                  {relatedEvidence.matchedCerts.map((cert) => (
                    <li
                      key={cert.id}
                      className="text-sm text-zinc-800 dark:text-zinc-200 flex items-center justify-between gap-2"
                    >
                      <span className="truncate font-medium">{cert.title}</span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
                        {cert.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Supported by foundational B.Tech CSE (Data Science) curriculum.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
