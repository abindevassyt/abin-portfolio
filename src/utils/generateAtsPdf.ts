import { jsPDF } from "jspdf";
import {
  SHARED_EDUCATION,
  SHARED_RESUME_HEADER,
  type RoleResumeProfile,
} from "@/data/resumes";

/**
 * Generates a 100% ATS-parseable, pure text-layer single-column PDF
 * using standard Helvetica font and 0.6in margins (zero tables, icons, or images).
 */
export function downloadAtsResumePdf(profile: RoleResumeProfile): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "in",
    format: "letter",
  });

  const margin = 0.6;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxLineWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (neededInches: number) => {
    if (y + neededInches > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const addWrappedText = (
    text: string,
    x: number,
    fontSize: number,
    style: "normal" | "bold" | "italic" = "normal",
    lineHeight = 0.17,
    indent = 0
  ) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, maxLineWidth - indent);
    for (const line of lines) {
      ensureSpace(lineHeight + 0.04);
      doc.text(line, x + indent, y);
      y += lineHeight;
    }
  };

  const addSectionHeader = (title: string) => {
    ensureSpace(0.4);
    y += 0.1;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 20, 20);
    doc.text(title, margin, y);
    y += 0.05;
    doc.setDrawColor(80, 80, 80);
    doc.setLineWidth(0.01);
    doc.line(margin, y, pageWidth - margin, y);
    y += 0.16;
  };

  // Header
  doc.setTextColor(15, 15, 15);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(SHARED_RESUME_HEADER.name, margin, y);
  y += 0.22;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(50, 50, 50);
  doc.text(profile.targetHeadline, margin, y);
  y += 0.18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(35, 35, 35);
  const contactLine1 = `${SHARED_RESUME_HEADER.location} | ${SHARED_RESUME_HEADER.email} | ${SHARED_RESUME_HEADER.phone}`;
  const contactLine2 = `GitHub: ${SHARED_RESUME_HEADER.github} | LinkedIn: ${SHARED_RESUME_HEADER.linkedin}`;
  doc.text(contactLine1, margin, y);
  y += 0.15;
  doc.text(contactLine2, margin, y);
  y += 0.12;

  // SUMMARY
  addSectionHeader("SUMMARY");
  addWrappedText(profile.summary, margin, 9.5, "normal", 0.16);

  // TECHNICAL SKILLS
  addSectionHeader("TECHNICAL SKILLS");
  for (const group of profile.skillGroups) {
    addWrappedText(
      `${group.group}: ${group.items.join(", ")}`,
      margin,
      9.5,
      "normal",
      0.16
    );
  }

  // EXPERIENCE
  addSectionHeader("EXPERIENCE");
  for (const exp of profile.experience) {
    ensureSpace(0.45);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`${exp.role} — ${exp.organization}`, margin, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`${exp.period} | ${exp.location}`, pageWidth - margin, y, {
      align: "right",
    });
    y += 0.16;
    for (const bullet of exp.bullets) {
      addWrappedText(`- ${bullet}`, margin, 9.2, "normal", 0.155, 0.12);
    }
    y += 0.06;
  }

  // PROJECTS
  addSectionHeader("PROJECTS");
  for (const proj of profile.projects) {
    ensureSpace(0.4);
    addWrappedText(`${proj.name} (${proj.tech})`, margin, 9.8, "bold", 0.16);
    for (const bullet of proj.bullets) {
      addWrappedText(`- ${bullet}`, margin, 9.2, "normal", 0.155, 0.12);
    }
    y += 0.05;
  }

  // EDUCATION
  addSectionHeader("EDUCATION");
  for (const edu of SHARED_EDUCATION) {
    ensureSpace(0.35);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.8);
    doc.text(edu.degree, margin, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(edu.period, pageWidth - margin, y, { align: "right" });
    y += 0.15;
    addWrappedText(`${edu.institution} — ${edu.details}`, margin, 9.2, "normal", 0.15);
    y += 0.04;
  }

  // CERTIFICATIONS
  addSectionHeader("CERTIFICATIONS");
  for (const cert of profile.certifications) {
    addWrappedText(`- ${cert}`, margin, 9.2, "normal", 0.155, 0.1);
  }

  doc.save(profile.fileName);
}

export function generatePlainTextResume(profile: RoleResumeProfile): string {
  const lines: string[] = [
    SHARED_RESUME_HEADER.name,
    profile.targetHeadline,
    `${SHARED_RESUME_HEADER.location} | ${SHARED_RESUME_HEADER.email} | ${SHARED_RESUME_HEADER.phone}`,
    `GitHub: ${SHARED_RESUME_HEADER.github} | LinkedIn: ${SHARED_RESUME_HEADER.linkedin}`,
    "",
    "SUMMARY",
    profile.summary,
    "",
    "TECHNICAL SKILLS",
    ...profile.skillGroups.map((g) => `${g.group}: ${g.items.join(", ")}`),
    "",
    "EXPERIENCE",
    ...profile.experience.flatMap((exp) => [
      `${exp.role} — ${exp.organization} (${exp.period} | ${exp.location})`,
      ...exp.bullets.map((b) => `  - ${b}`),
    ]),
    "",
    "PROJECTS",
    ...profile.projects.flatMap((p) => [
      `${p.name} (${p.tech})`,
      ...p.bullets.map((b) => `  - ${b}`),
    ]),
    "",
    "EDUCATION",
    ...SHARED_EDUCATION.map(
      (e) => `${e.degree} | ${e.institution} (${e.period})\n  ${e.details}`
    ),
    "",
    "CERTIFICATIONS",
    ...profile.certifications.map((c) => `  - ${c}`),
  ];
  return lines.join("\n");
}
