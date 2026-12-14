import { Check, ExternalLink, Github, Pencil, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem, ProjectLinkSet } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialEditMode?: boolean;
  onClose: () => void;
  onSaveLinks: (projectId: string, links: ProjectLinkSet) => void;
}

export function ProjectModal({
  project,
  initialEditMode = false,
  onClose,
  onSaveLinks,
}: ProjectModalProps) {
  const [editingLinks, setEditingLinks] = useState(initialEditMode);
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (project) {
      setGithubUrl(project.githubUrl);
      setLiveUrl(project.liveUrl);
      setEditingLinks(initialEditMode);
      setSavedNotice(false);
    }
  }, [project, initialEditMode]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveLinks(project.id, {
      githubUrl: githubUrl.trim(),
      liveUrl: liveUrl.trim(),
    });
    setSavedNotice(true);
    setEditingLinks(false);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 glass-surface"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#111118] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-[#181822]">
          <img
            src={project.screenshot}
            alt={`${project.title} screenshot`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {project.category} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-violet-700 dark:text-violet-300">
              {project.subtitle}
            </p>
          </div>

          <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-200">
            {project.longDescription}
          </p>

          {/* Key Implementation Highlights */}
          <div className="pt-4 border-t border-zinc-200/80 dark:border-white/10">
            <h4 className="text-sm font-semibold text-zinc-950 dark:text-white mb-3">
              Key Implementation Details
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-600 dark:bg-violet-400 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack (Clean unboxed typography) */}
          <div className="pt-4 border-t border-zinc-200/80 dark:border-white/10">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Technologies Used
            </p>
            <p className="mt-1.5 font-mono text-sm text-zinc-900 dark:text-zinc-100">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {/* Actions & Editable Placeholder Link Form */}
          <div className="pt-4 border-t border-zinc-200/80 dark:border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repo</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingLinks(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-white/15 text-zinc-700 dark:text-zinc-200 text-xs font-semibold hover:border-violet-500 transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    <span>Add GitHub Link</span>
                  </button>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Demo</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingLinks(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-white/15 text-zinc-700 dark:text-zinc-200 text-xs font-semibold hover:border-violet-500 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Add Live Demo Link</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setEditingLinks((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-700 dark:text-violet-300 hover:underline whitespace-nowrap"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>{editingLinks ? 'Hide Link Editor' : 'Edit Project Links'}</span>
              </button>
            </div>

            {savedNotice && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <Check className="w-4 h-4" />
                <span>Project links updated and saved locally.</span>
              </p>
            )}

            {editingLinks && (
              <form
                onSubmit={handleSave}
                className="rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5 p-4 space-y-3"
              >
                <p className="text-xs text-zinc-600 dark:text-zinc-300">
                  Link your GitHub repository or hosted demo URL. Leave blank to keep as an editable placeholder.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="proj-github-url"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                    >
                      GitHub Repository URL
                    </label>
                    <input
                      id="proj-github-url"
                      type="url"
                      placeholder="https://github.com/username/repo"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      className="w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#0D0D14] px-3 py-2 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="proj-live-url"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                    >
                      Live Demo URL
                    </label>
                    <input
                      id="proj-live-url"
                      type="url"
                      placeholder="https://demo.example.com"
                      value={liveUrl}
                      onChange={(e) => setLiveUrl(e.target.value)}
                      className="w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#0D0D14] px-3 py-2 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingLinks(false)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-violet-600 hover:bg-violet-700 text-white"
                  >
                    Save Links
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
