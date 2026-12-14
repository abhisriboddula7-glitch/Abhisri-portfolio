export type ThemeMode = 'light' | 'dark';

export type SkillCategoryId = 'programming' | 'data' | 'ai' | 'other';

export interface SkillItem {
  name: string;
  category: SkillCategoryId;
  focus: string;
}

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectLinkSet {
  githubUrl: string;
  liveUrl: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  longDescription: string;
  highlights: string[];
  technologies: string[];
  screenshot: string;
  githubUrl: string;
  liveUrl: string;
}

export type CertificationProvider = 'NASSCOM Foundation' | 'Udemy' | 'Job Simulation' | 'Custom';

export interface CertificationAsset {
  fileName: string;
  fileType: 'image' | 'pdf';
  dataUrl: string;
  uploadedAt: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificationProvider;
  focusArea: string;
  credentialNote: string;
  isCustom?: boolean;
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
}

export interface StatMetric {
  id: string;
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface ResumeDocument {
  fileName: string;
  dataUrl: string;
  isCustom: boolean;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  relatedSection?: {
    label: string;
    href: string;
  };
}
