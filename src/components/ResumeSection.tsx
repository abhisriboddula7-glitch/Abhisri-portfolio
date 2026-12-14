import {
  CheckCircle2,
  Download,
  Eye,
  FileText,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  INITIAL_CERTIFICATIONS,
  INITIAL_PROJECTS,
  PORTFOLIO_PROFILE,
  SKILL_GROUPS,
} from '../data/portfolio';
import type { ResumeDocument, SocialLinks } from '../types/portfolio';

interface ResumeSectionProps {
  resume: ResumeDocument;
  socialLinks: SocialLinks;
  onUploadResumePdf: (file: File) => void;
  onResetResume: () => void;
  onDownloadResume: () => void;
}

export function ResumeSection({
  resume,
  socialLinks,
  onUploadResumePdf,
  onResetResume,
  onDownloadResume,
}: ResumeSectionProps) {
  const [previewMode, setPreviewMode] = useState<'document' | 'pdf'>('document');
  const [modalOpen, setModalOpen] = useState(false);
  const [uploadNotice, setUploadNotice] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const handleFileSelected = (file: File) => {
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadNotice('Please select a valid .pdf file.');
      return;
    }
    onUploadResumePdf(file);
    setPreviewMode('pdf');
    setUploadNotice(`Uploaded ${file.name}.`);
    window.setTimeout(() => setUploadNotice(''), 4000);
  };

  return (
    <section
      id="resume"
      className="py-16 sm:py-24 border-t border-zinc-200/75 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
              Curriculum Vitae
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
              Resume preview and PDF download.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-zinc-50 dark:hover:bg-white/10 text-zinc-900 dark:text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Eye className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Upload & Manage Resume PDF */}
          <div className="lg:col-span-4 space-y-5">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const file = e.dataTransfer.files?.[0];
                if (file) handleFileSelected(file);
              }}
              className={`rounded-2xl border p-6 transition-colors ${
                dragActive
                  ? 'border-violet-500 bg-violet-50/70 dark:bg-violet-500/10'
                  : 'border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-zinc-950 dark:text-white truncate">
                    {resume.fileName}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {resume.isCustom ? 'Custom Uploaded PDF' : 'Portfolio Standard PDF'}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                Upload your own resume PDF anytime to replace both the preview and the Download Resume button across the site.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleFileSelected(file);
                    e.target.value = '';
                  }
                }}
              />

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-violet-400/70 dark:border-violet-400/40 bg-violet-50/60 dark:bg-violet-500/10 hover:bg-violet-100/70 dark:hover:bg-violet-500/20 text-violet-800 dark:text-violet-200 text-xs font-semibold transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload & Replace PDF</span>
                </button>

                {resume.isCustom && (
                  <button
                    type="button"
                    onClick={() => {
                      onResetResume();
                      setPreviewMode('document');
                      setUploadNotice('Restored default portfolio PDF.');
                      window.setTimeout(() => setUploadNotice(''), 3000);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-zinc-200 dark:border-white/15 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Default Resume</span>
                  </button>
                )}
              </div>

              {uploadNotice && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-violet-700 dark:text-violet-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{uploadNotice}</span>
                </p>
              )}
            </div>

            {/* Preview Mode Switch */}
            <div className="rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] p-5 space-y-3">
              <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                Preview Format
              </p>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-white/5">
                <button
                  type="button"
                  onClick={() => setPreviewMode('document')}
                  className={`py-2 text-xs font-medium rounded-lg transition-colors ${
                    previewMode === 'document'
                      ? 'bg-white dark:bg-violet-600 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  Interactive Sheet
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('pdf')}
                  className={`py-2 text-xs font-medium rounded-lg transition-colors ${
                    previewMode === 'pdf'
                      ? 'bg-white dark:bg-violet-600 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  Native PDF Frame
                </button>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {resume.isCustom
                  ? 'Viewing your uploaded PDF in Native PDF Frame mode is recommended.'
                  : 'Switch between the crisp HTML resume sheet and the live generated PDF.'}
              </p>
            </div>
          </div>

          {/* Right Column: Live Resume Preview */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] overflow-hidden shadow-sm">
              {previewMode === 'pdf' || resume.isCustom ? (
                <div className="bg-zinc-100 dark:bg-[#0D0D14]">
                  <iframe
                    title="Abhisri Resume PDF Preview"
                    src={resume.dataUrl}
                    className="w-full h-[640px] bg-white"
                  />
                </div>
              ) : (
                <div className="p-6 sm:p-10 space-y-6 text-zinc-900 dark:text-zinc-100">
                  {/* Document Header */}
                  <div className="pb-5 border-b border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                        {PORTFOLIO_PROFILE.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-violet-700 dark:text-violet-300">
                        B.Tech Computer Science & Engineering (Data Science)
                      </p>
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-right space-y-0.5">
                      <p>{socialLinks.email}</p>
                      <p>
                        {PORTFOLIO_PROFILE.education.institution} · Class of{' '}
                        <span className="tabular-nums">{PORTFOLIO_PROFILE.education.graduationYear}</span>
                      </p>
                    </div>
                  </div>

                  {/* Summary */}
                  <div>
                    <h4 className="text-xs font-bold tracking-wide text-zinc-500 dark:text-zinc-400">
                      Summary
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {PORTFOLIO_PROFILE.aboutBio}
                    </p>
                  </div>

                  {/* Education */}
                  <div>
                    <h4 className="text-xs font-bold tracking-wide text-zinc-500 dark:text-zinc-400">
                      Education
                    </h4>
                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {PORTFOLIO_PROFILE.education.institution}
                      </p>
                      <p className="font-mono tabular-nums text-xs font-semibold text-violet-700 dark:text-violet-300">
                        CGPA: {PORTFOLIO_PROFILE.education.cgpa} · Graduation{' '}
                        {PORTFOLIO_PROFILE.education.graduationYear}
                      </p>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      {PORTFOLIO_PROFILE.education.degree} ({PORTFOLIO_PROFILE.education.yearOfStudy})
                    </p>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="text-xs font-bold tracking-wide text-zinc-500 dark:text-zinc-400">
                      Skills
                    </h4>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      {SKILL_GROUPS.map((group) => (
                        <div key={group.id}>
                          <span className="font-semibold text-zinc-900 dark:text-white">
                            {group.title}:{' '}
                          </span>
                          <span className="text-zinc-600 dark:text-zinc-300">
                            {group.skills.map((s) => s.name).join(', ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Projects */}
                  <div>
                    <h4 className="text-xs font-bold tracking-wide text-zinc-500 dark:text-zinc-400">
                      Projects
                    </h4>
                    <ul className="mt-2 space-y-2.5 text-xs">
                      {INITIAL_PROJECTS.map((proj) => (
                        <li key={proj.id}>
                          <span className="font-semibold text-zinc-950 dark:text-white">
                            {proj.title}
                          </span>{' '}
                          <span className="font-mono text-zinc-500 dark:text-zinc-400">
                            ({proj.technologies.join(', ')})
                          </span>
                          <p className="mt-0.5 text-zinc-600 dark:text-zinc-300">
                            {proj.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Certifications */}
                  <div>
                    <h4 className="text-xs font-bold tracking-wide text-zinc-500 dark:text-zinc-400">
                      Certifications
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {INITIAL_CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(' · ')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Resume Viewer Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 glass-surface"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-4xl h-[88vh] flex flex-col rounded-2xl border border-white/15 bg-white dark:bg-[#111118] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between gap-4">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-display text-base font-bold text-zinc-950 dark:text-white"
                >
                  {resume.fileName}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {resume.isCustom ? 'Custom uploaded resume PDF' : 'Generated factual portfolio PDF'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close resume viewer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <iframe
              title="Resume Fullscreen PDF Viewer"
              src={resume.dataUrl}
              className="flex-1 w-full bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
