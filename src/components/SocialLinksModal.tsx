import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { SocialLinks } from '../types/portfolio';

interface SocialLinksModalProps {
  open: boolean;
  highlightField?: 'github' | 'linkedin' | 'email';
  socialLinks: SocialLinks;
  onClose: () => void;
  onSave: (links: SocialLinks) => void;
}

export function SocialLinksModal({
  open,
  highlightField,
  socialLinks,
  onClose,
  onSave,
}: SocialLinksModalProps) {
  const [email, setEmail] = useState(socialLinks.email);
  const [github, setGithub] = useState(socialLinks.github);
  const [linkedin, setLinkedin] = useState(socialLinks.linkedin);

  useEffect(() => {
    if (open) {
      setEmail(socialLinks.email);
      setGithub(socialLinks.github);
      setLinkedin(socialLinks.linkedin);
    }
  }, [open, socialLinks]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      email: email.trim() || socialLinks.email,
      github: github.trim(),
      linkedin: linkedin.trim(),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="social-links-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 glass-surface"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#111118] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200/80 dark:border-white/10">
          <div>
            <h3
              id="social-links-title"
              className="font-display text-lg font-bold text-zinc-950 dark:text-white"
            >
              Edit Profile Links
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Update your contact and social URLs anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close links editor"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="edit-email"
              className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1"
            >
              Email Address
            </label>
            <input
              id="edit-email"
              type="email"
              autoFocus={highlightField === 'email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#0D0D14] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label
              htmlFor="edit-github"
              className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1"
            >
              GitHub URL
            </label>
            <input
              id="edit-github"
              type="url"
              autoFocus={highlightField === 'github'}
              placeholder="https://github.com/your-username"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#0D0D14] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label
              htmlFor="edit-linkedin"
              className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1"
            >
              LinkedIn URL
            </label>
            <input
              id="edit-linkedin"
              type="url"
              autoFocus={highlightField === 'linkedin'}
              placeholder="https://linkedin.com/in/your-profile"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#0D0D14] px-3 py-2 text-sm text-zinc-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold"
            >
              Save Links
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
