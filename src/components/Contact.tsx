import { Check, Copy, Github, Linkedin, Mail, Pencil, Send } from 'lucide-react';
import { useState } from 'react';
import type { SocialLinks } from '../types/portfolio';

interface ContactProps {
  socialLinks: SocialLinks;
  onOpenLinksEditor: (highlightField?: 'github' | 'linkedin' | 'email') => void;
}

export function Contact({ socialLinks, onOpenLinksEditor }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback if clipboard is unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please complete all fields before sending your message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${socialLinks.email}?subject=${encodeURIComponent(
    subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Abhisri,\n\nFrom: ${name} (${email})\n\n${message}`
  )}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-zinc-200/75 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
                Get in Touch
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
                Open to internships and data-driven collaborations.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Reach out regarding Data Science, Data Analytics, AI, or Python Developer internship roles, academic projects, or technical discussions.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* Email Card */}
              <div className="rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${socialLinks.email}`}
                      className="block text-sm font-semibold text-zinc-950 dark:text-white hover:text-violet-700 dark:hover:text-violet-300 truncate"
                    >
                      {socialLinks.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/15 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400 transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Card */}
              <div className="rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      LinkedIn
                    </p>
                    {socialLinks.linkedin ? (
                      <a
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-sm font-semibold text-zinc-950 dark:text-white hover:text-violet-700 dark:hover:text-violet-300 truncate"
                      >
                        {socialLinks.linkedin}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                        Placeholder — add your LinkedIn URL
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLinksEditor('linkedin')}
                  aria-label="Edit LinkedIn link"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/15 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400 transition-colors shrink-0"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{socialLinks.linkedin ? 'Edit' : 'Add'}</span>
                </button>
              </div>

              {/* GitHub Card */}
              <div className="rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
                    <Github className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      GitHub
                    </p>
                    {socialLinks.github ? (
                      <a
                        href={socialLinks.github}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-sm font-semibold text-zinc-950 dark:text-white hover:text-violet-700 dark:hover:text-violet-300 truncate"
                      >
                        {socialLinks.github}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                        Placeholder — add your GitHub URL
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLinksEditor('github')}
                  aria-label="Edit GitHub link"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/15 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400 transition-colors shrink-0"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{socialLinks.github ? 'Edit' : 'Add'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-2xl bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                    Message Ready for {name}
                  </h3>
                  <p className="max-w-md mx-auto text-sm text-zinc-600 dark:text-zinc-300">
                    Your message has been prepared. Click below to launch your default email app directly to{' '}
                    <span className="font-medium">{socialLinks.email}</span>, or reset to send another note.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-white/15 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-white/5"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Recruiter or colleague name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50/70 dark:bg-[#0D0D14] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50/70 dark:bg-[#0D0D14] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Data Science Internship / Project Collaboration"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                      className="w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50/70 dark:bg-[#0D0D14] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Share details about the opportunity or question..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-zinc-50/70 dark:bg-[#0D0D14] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Direct delivery via your email client or copy email on the left.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
