import { PORTFOLIO_PROFILE, SKILL_GROUPS } from '../data/portfolio';
import type { CertificationItem, ProjectItem, SocialLinks } from '../types/portfolio';

export interface AssistantReply {
  text: string;
  relatedSection?: {
    label: string;
    href: string;
  };
}

export function answerPortfolioQuestion(
  rawQuery: string,
  context: {
    projects: ProjectItem[];
    certifications: CertificationItem[];
    socialLinks: SocialLinks;
  }
): AssistantReply {
  const q = rawQuery.toLowerCase().trim();

  if (!q) {
    return {
      text: "Ask me anything about Abhisri's education, CGPA, technical skills, projects, certifications, resume, or internship availability.",
    };
  }

  // Greeting
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste)\b/.test(q)) {
    return {
      text: `Hello! I'm Abhi's Portfolio assistant. Abhisri is a third-year B.Tech Computer Science (Data Science) student at ${PORTFOLIO_PROFILE.education.institution} with a ${PORTFOLIO_PROFILE.education.cgpa} CGPA. What would you like to know about her work?`,
      relatedSection: { label: 'Explore Projects', href: '#projects' },
    };
  }

  // Education, college, CGPA, graduation
  if (
    /(cgpa|gpa|grade|score|college|university|institute|vignan|education|degree|year|graduat|2028|b\.?tech)/.test(
      q
    )
  ) {
    return {
      text: `Abhisri is a third-year B.Tech Computer Science & Engineering (Data Science) student at ${PORTFOLIO_PROFILE.education.institution}. She is graduating in ${PORTFOLIO_PROFILE.education.graduationYear} and maintains a ${PORTFOLIO_PROFILE.education.cgpa} CGPA.`,
      relatedSection: { label: 'View About & Education', href: '#about' },
    };
  }

  // Specific projects
  if (/(beauty|cosmetic|customtkinter|tkinter)/.test(q)) {
    const beauty = context.projects.find((p) => p.id === 'abhisri-beauty-retail');
    if (beauty) {
      return {
        text: `${beauty.title} is built with ${beauty.technologies.join(', ')}. ${beauty.description}`,
        relatedSection: { label: 'View Projects', href: '#projects' },
      };
    }
  }

  if (/(nexora|supermarket|super market)/.test(q)) {
    const nexora = context.projects.find((p) => p.id === 'nexora-supermarket-billing');
    if (nexora) {
      return {
        text: `${nexora.title} is a retail billing management application. ${nexora.description}`,
        relatedSection: { label: 'View Projects', href: '#projects' },
      };
    }
  }

  if (/(wonder|india|360|virtual|tour|voice)/.test(q)) {
    const wonders = context.projects.find((p) => p.id === 'seven-wonders-india');
    if (wonders) {
      return {
        text: `${wonders.title} is an interactive 360-degree virtual tour with voice guidance showcasing iconic landmarks across India.`,
        relatedSection: { label: 'View Projects', href: '#projects' },
      };
    }
  }

  // General projects
  if (/(project|build|built|portfolio|work|app|system|sqlite|github)/.test(q)) {
    const titles = context.projects.map((p) => p.title).join('; ');
    return {
      text: `Abhisri has ${context.projects.length} featured projects: ${titles}. They highlight Python OOP desktop software with SQLite, retail billing logic, and interactive web media.`,
      relatedSection: { label: 'Jump to Projects', href: '#projects' },
    };
  }

  // Certifications
  if (/(certif|nasscom|udemy|krish|ethics|simulation|course|credential)/.test(q)) {
    const nasscom = context.certifications
      .filter((c) => c.issuer.includes('NASSCOM'))
      .map((c) => c.title)
      .join(', ');
    const udemy = context.certifications
      .filter((c) => c.issuer.includes('Udemy'))
      .map((c) => `${c.title} (${c.issuer})`)
      .join(', ');
    return {
      text: `Abhisri holds ${context.certifications.length} certifications: NASSCOM Foundation (${nasscom}), Udemy (${udemy}), and a Job Simulation Certificate. You can also preview uploaded certificate files directly in the Certifications section.`,
      relatedSection: { label: 'View Certifications', href: '#certifications' },
    };
  }

  // Skills & Data / AI roles
  if (
    /(skill|tech|stack|python|java|sql|excel|power bi|powerbi|machine learning|generative ai|genai|image processing|prompt|analyst|data|language|tool)/.test(
      q
    )
  ) {
    const summary = SKILL_GROUPS.map(
      (g) => `${g.title}: ${g.skills.map((s) => s.name).join(', ')}`
    ).join(' | ');
    return {
      text: `Here is Abhisri's full skill set — ${summary}.`,
      relatedSection: { label: 'Explore Skills Matrix', href: '#skills' },
    };
  }

  // Resume
  if (/(resume|cv|pdf|download)/.test(q)) {
    return {
      text: "You can preview and download Abhisri's resume as a PDF directly from the Resume section (or via the Download Resume button in the hero). You can also upload a new PDF there anytime.",
      relatedSection: { label: 'Go to Resume', href: '#resume' },
    };
  }

  // Internship / Availability / Contact / Hire
  if (/(intern|hire|availab|contact|email|reach|linkedin|connect|open to|role|job)/.test(q)) {
    return {
      text: `Abhisri is currently open to Data Science, Data Analyst, AI, and Python Developer internship opportunities. You can reach her directly at ${context.socialLinks.email} or send a message using the Contact form.`,
      relatedSection: { label: 'Contact Abhisri', href: '#contact' },
    };
  }

  // Honest grounded fallback (never invents experience or credentials)
  return {
    text: `I only answer using verified details in Abhisri's portfolio so nothing is invented. Ask me about her B.Tech CSE (Data Science) studies (9.0 CGPA, Class of 2028), skills (Python, SQL, Power BI, ML, GenAI), her 3 projects, her 8 certifications, her resume, or how to contact her.`,
    relatedSection: { label: 'View Full Portfolio', href: '#about' },
  };
}
