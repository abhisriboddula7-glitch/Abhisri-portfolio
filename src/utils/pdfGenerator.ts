import {
  INITIAL_CERTIFICATIONS,
  INITIAL_PROJECTS,
  PORTFOLIO_PROFILE,
  SKILL_GROUPS,
} from '../data/portfolio';
import type { SocialLinks } from '../types/portfolio';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '\u2013' || ch === '\u2014') return '-';
      if (ch === '\u2018' || ch === '\u2019') return "'";
      if (ch === '\u201C' || ch === '\u201D') return '"';
      if (ch === '\u00B0') return ' deg';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

interface PdfLine {
  text: string;
  font: 'F1' | 'F2'; // F1 = Helvetica, F2 = Helvetica-Bold
  size: number;
  spacingAfter: number;
  indent?: number;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function generateDefaultResumePdfDataUrl(socialLinks: SocialLinks): string {
  const lines: PdfLine[] = [];

  const addWrapped = (
    text: string,
    font: 'F1' | 'F2',
    size: number,
    maxChars: number,
    spacingAfter: number,
    indent = 0
  ) => {
    const wrapped = wrapText(text, maxChars);
    wrapped.forEach((line, idx) => {
      lines.push({
        text: line,
        font,
        size,
        spacingAfter: idx === wrapped.length - 1 ? spacingAfter : size + 4,
        indent,
      });
    });
  };

  // Header
  lines.push({ text: PORTFOLIO_PROFILE.name.toUpperCase(), font: 'F2', size: 20, spacingAfter: 20 });
  lines.push({
    text: 'B.Tech Computer Science (Data Science) | Class of 2028',
    font: 'F2',
    size: 11,
    spacingAfter: 15,
  });

  const contactParts = [
    `Email: ${socialLinks.email}`,
    socialLinks.linkedin ? `LinkedIn: ${socialLinks.linkedin}` : 'LinkedIn: Available on request',
    socialLinks.github ? `GitHub: ${socialLinks.github}` : 'GitHub: Available on request',
  ];
  addWrapped(contactParts.join('  |  '), 'F1', 9.5, 92, 18);

  // Summary
  lines.push({ text: 'PROFILE', font: 'F2', size: 11.5, spacingAfter: 14 });
  addWrapped(PORTFOLIO_PROFILE.aboutBio, 'F1', 9.5, 90, 16);

  // Education
  lines.push({ text: 'EDUCATION', font: 'F2', size: 11.5, spacingAfter: 14 });
  lines.push({
    text: `${PORTFOLIO_PROFILE.education.institution}`,
    font: 'F2',
    size: 10,
    spacingAfter: 13,
  });
  lines.push({
    text: `${PORTFOLIO_PROFILE.education.degree}  |  Expected Graduation: ${PORTFOLIO_PROFILE.education.graduationYear}  |  CGPA: ${PORTFOLIO_PROFILE.education.cgpa}`,
    font: 'F1',
    size: 9.5,
    spacingAfter: 16,
  });

  // Skills
  lines.push({ text: 'TECHNICAL & CORE SKILLS', font: 'F2', size: 11.5, spacingAfter: 14 });
  for (const group of SKILL_GROUPS) {
    const names = group.skills.map((s) => s.name).join(', ');
    addWrapped(`${group.title}: ${names}`, 'F1', 9.5, 90, 13);
  }
  lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 6 });

  // Projects
  lines.push({ text: 'PROJECTS', font: 'F2', size: 11.5, spacingAfter: 14 });
  for (const proj of INITIAL_PROJECTS) {
    lines.push({
      text: `${proj.title} (${proj.technologies.join(', ')})`,
      font: 'F2',
      size: 10,
      spacingAfter: 12,
    });
    addWrapped(`- ${proj.description}`, 'F1', 9.2, 88, 13, 8);
  }
  lines.push({ text: '', font: 'F1', size: 8, spacingAfter: 6 });

  // Certifications
  lines.push({ text: 'CERTIFICATIONS', font: 'F2', size: 11.5, spacingAfter: 14 });
  for (const cert of INITIAL_CERTIFICATIONS) {
    lines.push({
      text: `- ${cert.title} - ${cert.issuer}`,
      font: 'F1',
      size: 9.3,
      spacingAfter: 12,
      indent: 6,
    });
  }

  // Build PDF content stream (A4: 595 x 842 pt)
  const contentOps: string[] = [];
  let y = 795;
  const leftMargin = 48;

  for (const line of lines) {
    if (y < 48) break;
    if (line.text) {
      const x = leftMargin + (line.indent ?? 0);
      contentOps.push('BT');
      contentOps.push(`/${line.font} ${line.size} Tf`);
      contentOps.push(`1 0 0 1 ${x} ${y} Tm`);
      contentOps.push(`(${escapePdfText(line.text)}) Tj`);
      contentOps.push('ET');
    }
    y -= line.spacingAfter;
  }

  // Subtle top accent rule under header
  contentOps.push('0.48 0.23 0.93 RG');
  contentOps.push('1.2 w');
  contentOps.push('48 754 m 547 754 l S');

  const streamContent = contentOps.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  // Encode ASCII-safe PDF string to base64 data URL
  const base64 = btoa(pdf);
  return `data:application/pdf;base64,${base64}`;
}
