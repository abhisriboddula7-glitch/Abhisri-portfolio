import { useEffect, useMemo, useState } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioChatbot } from './components/PortfolioChatbot';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { ResumeSection } from './components/ResumeSection';
import { Skills } from './components/Skills';
import { SocialLinksModal } from './components/SocialLinksModal';
import {
  INITIAL_CERTIFICATIONS,
  INITIAL_PROJECTS,
  INITIAL_SOCIAL_LINKS,
  PORTFOLIO_PROFILE,
} from './data/portfolio';
import type {
  CertificationAsset,
  CertificationItem,
  ProjectItem,
  ProjectLinkSet,
  ResumeDocument,
  SocialLinks,
  ThemeMode,
} from './types/portfolio';
import { generateDefaultResumePdfDataUrl } from './utils/pdfGenerator';

const STORAGE_KEYS = {
  theme: 'abhisri_theme',
  portrait: 'abhisri_custom_portrait',
  socialLinks: 'abhisri_social_links',
  projectLinks: 'abhisri_project_links',
  certAssets: 'abhisri_cert_assets',
  customCerts: 'abhisri_custom_certs',
  customResume: 'abhisri_custom_resume',
};

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSaveJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Gracefully keep in-memory state if localStorage quota is exceeded by large PDFs
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  const [customPortrait, setCustomPortrait] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.portrait) || '';
    } catch {
      return '';
    }
  });

  const [socialLinks, setSocialLinks] = useState<SocialLinks>(() =>
    safeReadJson<SocialLinks>(STORAGE_KEYS.socialLinks, INITIAL_SOCIAL_LINKS)
  );

  const [projectLinkOverrides, setProjectLinkOverrides] = useState<Record<string, ProjectLinkSet>>(
    () => safeReadJson<Record<string, ProjectLinkSet>>(STORAGE_KEYS.projectLinks, {})
  );

  const [certAssets, setCertAssets] = useState<Record<string, CertificationAsset>>(() =>
    safeReadJson<Record<string, CertificationAsset>>(STORAGE_KEYS.certAssets, {})
  );

  const [customCertifications, setCustomCertifications] = useState<CertificationItem[]>(() =>
    safeReadJson<CertificationItem[]>(STORAGE_KEYS.customCerts, [])
  );

  const [customResume, setCustomResume] = useState<ResumeDocument | null>(() =>
    safeReadJson<ResumeDocument | null>(STORAGE_KEYS.customResume, null)
  );

  const [selectedProjectState, setSelectedProjectState] = useState<{
    project: ProjectItem | null;
    editLinks: boolean;
  }>({ project: null, editLinks: false });

  const [linksModalState, setLinksModalState] = useState<{
    open: boolean;
    highlight?: 'github' | 'linkedin' | 'email';
  }>({ open: false });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  const projects = useMemo<ProjectItem[]>(() => {
    return INITIAL_PROJECTS.map((proj) => {
      const override = projectLinkOverrides[proj.id];
      if (!override) return proj;
      return {
        ...proj,
        githubUrl: override.githubUrl,
        liveUrl: override.liveUrl,
      };
    });
  }, [projectLinkOverrides]);

  const certifications = useMemo<CertificationItem[]>(() => {
    return [...INITIAL_CERTIFICATIONS, ...customCertifications];
  }, [customCertifications]);

  const activeResume = useMemo<ResumeDocument>(() => {
    if (customResume) return customResume;
    return {
      fileName: 'Abhisri_Resume.pdf',
      dataUrl: generateDefaultResumePdfDataUrl(socialLinks),
      isCustom: false,
      updatedAt: 'Portfolio Default',
    };
  }, [customResume, socialLinks]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleUploadPortrait = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setCustomPortrait(result);
      try {
        localStorage.setItem(STORAGE_KEYS.portrait, result);
      } catch {
        // Keep in-memory if image is large
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPortrait = () => {
    setCustomPortrait('');
    try {
      localStorage.removeItem(STORAGE_KEYS.portrait);
    } catch {
      // Ignore
    }
  };

  const handleSaveSocialLinks = (nextLinks: SocialLinks) => {
    setSocialLinks(nextLinks);
    safeSaveJson(STORAGE_KEYS.socialLinks, nextLinks);
  };

  const handleSaveProjectLinks = (projectId: string, links: ProjectLinkSet) => {
    setProjectLinkOverrides((prev) => {
      const next = { ...prev, [projectId]: links };
      safeSaveJson(STORAGE_KEYS.projectLinks, next);
      return next;
    });
    setSelectedProjectState((prev) =>
      prev.project && prev.project.id === projectId
        ? { ...prev, project: { ...prev.project, ...links } }
        : prev
    );
  };

  const handleUploadCertificateFile = (certId: string, file: File) => {
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      const asset: CertificationAsset = {
        fileName: file.name,
        fileType: isPdf ? 'pdf' : 'image',
        dataUrl,
        uploadedAt: new Date().toISOString(),
      };
      setCertAssets((prev) => {
        const next = { ...prev, [certId]: asset };
        safeSaveJson(STORAGE_KEYS.certAssets, next);
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveCertificateFile = (certId: string) => {
    setCertAssets((prev) => {
      const next = { ...prev };
      delete next[certId];
      safeSaveJson(STORAGE_KEYS.certAssets, next);
      return next;
    });
  };

  const handleAddCustomCertification = (title: string, issuer: string, file?: File) => {
    const id = `custom-cert-${Date.now()}`;
    const newCert: CertificationItem = {
      id,
      title,
      issuer,
      category: 'Custom',
      focusArea: title,
      credentialNote: `Added portfolio credential from ${issuer}.`,
      isCustom: true,
    };

    setCustomCertifications((prev) => {
      const next = [...prev, newCert];
      safeSaveJson(STORAGE_KEYS.customCerts, next);
      return next;
    });

    if (file) {
      handleUploadCertificateFile(id, file);
    }
  };

  const handleRemoveCustomCertification = (certId: string) => {
    setCustomCertifications((prev) => {
      const next = prev.filter((c) => c.id !== certId);
      safeSaveJson(STORAGE_KEYS.customCerts, next);
      return next;
    });
    handleRemoveCertificateFile(certId);
  };

  const handleUploadResumePdf = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      const nextResume: ResumeDocument = {
        fileName: file.name,
        dataUrl,
        isCustom: true,
        updatedAt: new Date().toISOString(),
      };
      setCustomResume(nextResume);
      safeSaveJson(STORAGE_KEYS.customResume, nextResume);
    };
    reader.readAsDataURL(file);
  };

  const handleResetResume = () => {
    setCustomResume(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.customResume);
    } catch {
      // Ignore
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = activeResume.dataUrl;
    link.download = activeResume.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#0B0B10] dark:bg-[#09090D] dark:text-[#F4F4F8] transition-colors duration-200">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="flex-1">
        <Hero
          theme={theme}
          onToggleTheme={handleToggleTheme}
          portraitUrl={customPortrait || PORTFOLIO_PROFILE.defaultPortrait}
          isCustomPortrait={Boolean(customPortrait)}
          onUploadPortrait={handleUploadPortrait}
          onResetPortrait={handleResetPortrait}
          socialLinks={socialLinks}
          onOpenLinksEditor={(highlight) => setLinksModalState({ open: true, highlight })}
          onDownloadResume={handleDownloadResume}
        />

        <About />

        <Skills
          projects={projects}
          certifications={certifications}
          onSelectProject={(project) =>
            setSelectedProjectState({ project, editLinks: false })
          }
        />

        <Projects
          projects={projects}
          onSelectProject={(project, editLinks = false) =>
            setSelectedProjectState({ project, editLinks })
          }
        />

        <Certifications
          certifications={certifications}
          uploadedAssets={certAssets}
          onUploadCertificateFile={handleUploadCertificateFile}
          onRemoveCertificateFile={handleRemoveCertificateFile}
          onAddCustomCertification={handleAddCustomCertification}
          onRemoveCustomCertification={handleRemoveCustomCertification}
        />

        <ResumeSection
          resume={activeResume}
          socialLinks={socialLinks}
          onUploadResumePdf={handleUploadResumePdf}
          onResetResume={handleResetResume}
          onDownloadResume={handleDownloadResume}
        />

        <Contact
          socialLinks={socialLinks}
          onOpenLinksEditor={(highlight) => setLinksModalState({ open: true, highlight })}
        />
      </main>

      <Footer
        theme={theme}
        onToggleTheme={handleToggleTheme}
        socialLinks={socialLinks}
      />

      <ProjectModal
        project={selectedProjectState.project}
        initialEditMode={selectedProjectState.editLinks}
        onClose={() => setSelectedProjectState({ project: null, editLinks: false })}
        onSaveLinks={handleSaveProjectLinks}
      />

      <SocialLinksModal
        open={linksModalState.open}
        highlightField={linksModalState.highlight}
        socialLinks={socialLinks}
        onClose={() => setLinksModalState({ open: false })}
        onSave={handleSaveSocialLinks}
      />

      <PortfolioChatbot
        projects={projects}
        certifications={certifications}
        socialLinks={socialLinks}
      />
    </div>
  );
}
