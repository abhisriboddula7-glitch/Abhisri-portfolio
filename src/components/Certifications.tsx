import {
  Award,
  Download,
  Eye,
  FileText,
  Image as ImageIcon,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  CertificationAsset,
  CertificationItem,
} from '../types/portfolio';

interface CertificationsProps {
  certifications: CertificationItem[];
  uploadedAssets: Record<string, CertificationAsset>;
  onUploadCertificateFile: (certId: string, file: File) => void;
  onRemoveCertificateFile: (certId: string) => void;
  onAddCustomCertification: (title: string, issuer: string, file?: File) => void;
  onRemoveCustomCertification: (certId: string) => void;
}

type FilterTab = 'All' | 'NASSCOM Foundation' | 'Udemy' | 'Job Simulation' | 'Uploaded';

export function Certifications({
  certifications,
  uploadedAssets,
  onUploadCertificateFile,
  onRemoveCertificateFile,
  onAddCustomCertification,
  onRemoveCustomCertification,
}: CertificationsProps) {
  const [filter, setFilter] = useState<FilterTab>('All');
  const [previewCertId, setPreviewCertId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newIssuer, setNewIssuer] = useState('');
  const [newFile, setNewFile] = useState<File | undefined>(undefined);
  const [formError, setFormError] = useState('');
  const rowFileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const addFileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredCertifications = useMemo(() => {
    if (filter === 'All') return certifications;
    if (filter === 'Uploaded') {
      return certifications.filter((c) => Boolean(uploadedAssets[c.id]));
    }
    return certifications.filter((c) => c.category === filter);
  }, [certifications, filter, uploadedAssets]);

  const previewCert = certifications.find((c) => c.id === previewCertId) ?? null;
  const previewAsset = previewCertId ? uploadedAssets[previewCertId] ?? null : null;

  useEffect(() => {
    if (!previewCertId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCertId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCertId]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newIssuer.trim()) {
      setFormError('Please enter both the certificate title and issuing organization.');
      return;
    }
    onAddCustomCertification(newTitle.trim(), newIssuer.trim(), newFile);
    setNewTitle('');
    setNewIssuer('');
    setNewFile(undefined);
    setFormError('');
    setShowAddForm(false);
  };

  const tabs: FilterTab[] = ['All', 'NASSCOM Foundation', 'Udemy', 'Job Simulation', 'Uploaded'];

  return (
    <section
      id="certifications"
      className="py-16 sm:py-24 border-t border-zinc-200/75 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
              Certifications & Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
              Verified training across AI, Python, and data workflows.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Certificate</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 w-fit max-w-full overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                filter === tab
                  ? 'bg-white dark:bg-violet-600 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Add Certificate Panel */}
        {showAddForm && (
          <form
            onSubmit={handleAddSubmit}
            className="mt-6 rounded-2xl border border-violet-300/70 dark:border-violet-500/40 bg-white dark:bg-[#111118] p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                Add & Upload New Certificate
              </h3>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                aria-label="Close add certificate form"
                className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="new-cert-title"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                >
                  Certificate Title
                </label>
                <input
                  id="new-cert-title"
                  type="text"
                  placeholder="e.g. Data Visualization with Power BI"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#0D0D14] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <div>
                <label
                  htmlFor="new-cert-issuer"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                >
                  Issuing Organization
                </label>
                <input
                  id="new-cert-issuer"
                  type="text"
                  placeholder="e.g. NASSCOM Foundation / Udemy"
                  value={newIssuer}
                  onChange={(e) => setNewIssuer(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#0D0D14] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Certificate File (Image or PDF)
                </label>
                <input
                  ref={addFileInputRef}
                  type="file"
                  accept="image/*,application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setNewFile(file);
                  }}
                />
                <button
                  type="button"
                  onClick={() => addFileInputRef.current?.click()}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-300 dark:border-white/20 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-500 transition-colors truncate"
                >
                  <Upload className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                  <span className="truncate">
                    {newFile ? newFile.name : 'Choose Image or PDF'}
                  </span>
                </button>
              </div>
            </div>

            {formError && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {formError}
              </p>
            )}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-xs font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-violet-600 hover:bg-violet-700 text-white"
              >
                Save Certificate
              </button>
            </div>
          </form>
        )}

        {/* Certifications Grid */}
        {filteredCertifications.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 dark:border-white/15 p-10 text-center">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              No uploaded certificate files yet in this view.
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Switch to All or upload an image/PDF on any certificate card below.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredCertifications.map((cert, idx) => {
              const asset = uploadedAssets[cert.id];
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-200/85 dark:border-white/10 bg-white dark:bg-[#111118] p-5 transition-colors hover:border-violet-400/60 dark:hover:border-violet-500/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-violet-700 dark:text-violet-300">
                        {cert.issuer}
                      </p>
                      <Award className="w-4 h-4 text-zinc-400 dark:text-zinc-500 shrink-0" />
                    </div>

                    <h3 className="mt-2 font-display text-base font-bold text-zinc-950 dark:text-white leading-snug">
                      {cert.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {cert.credentialNote}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-200/75 dark:border-white/10 space-y-2.5">
                    {asset && (
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                        <span className="inline-flex items-center gap-1.5 truncate">
                          {asset.fileType === 'image' ? (
                            <ImageIcon className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
                          ) : (
                            <FileText className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
                          )}
                          <span className="truncate">{asset.fileName}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveCertificateFile(cert.id)}
                          aria-label={`Remove uploaded file for ${cert.title}`}
                          className="text-zinc-400 hover:text-rose-500 transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <input
                      ref={(el) => {
                        rowFileInputRefs.current[cert.id] = el;
                      }}
                      type="file"
                      accept="image/*,application/pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          onUploadCertificateFile(cert.id, file);
                          e.target.value = '';
                        }
                      }}
                    />

                    <div className="flex items-center gap-2">
                      {asset && (
                        <button
                          type="button"
                          onClick={() => setPreviewCertId(cert.id)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => rowFileInputRefs.current[cert.id]?.click()}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/15 hover:border-violet-400 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors whitespace-nowrap"
                      >
                        <Upload className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                        <span>{asset ? 'Replace' : 'Upload File'}</span>
                      </button>

                      {cert.isCustom && (
                        <button
                          type="button"
                          onClick={() => onRemoveCustomCertification(cert.id)}
                          aria-label={`Delete ${cert.title}`}
                          className="p-2 rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-400 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal for Uploaded Certificate Image / PDF */}
      {previewCert && previewAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 glass-surface"
          onClick={() => setPreviewCertId(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-white/15 bg-white dark:bg-[#111118] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-violet-700 dark:text-violet-300">
                  {previewCert.issuer}
                </p>
                <h3
                  id="cert-lightbox-title"
                  className="font-display text-lg font-bold text-zinc-950 dark:text-white"
                >
                  {previewCert.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewAsset.dataUrl}
                  download={previewAsset.fileName}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-300 dark:border-white/15 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCertId(null)}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-zinc-100 dark:bg-[#09090D] p-4 flex items-center justify-center min-h-[420px]">
              {previewAsset.fileType === 'image' ? (
                <img
                  src={previewAsset.dataUrl}
                  alt={previewCert.title}
                  className="max-w-full max-h-[72vh] object-contain rounded-lg"
                />
              ) : (
                <iframe
                  title={previewCert.title}
                  src={previewAsset.dataUrl}
                  className="w-full h-[72vh] rounded-lg border border-zinc-200 dark:border-white/10 bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
