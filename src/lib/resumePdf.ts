import { portfolioData } from "@/data/portfolio";

function sanitizePdfText(text: string): string {
  return text
    .replace(/[\u2014\u2013]/g, "-")
    .replace(/\u00b7/g, "|")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";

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
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function buildPortfolioResumePdf(): Buffer {
  const { owner, experiences, education, skills, projects } = portfolioData;
  const commands: string[] = [];
  let y = 746;

  const drawText = (
    text: string,
    x: number,
    size: number,
    bold = false,
    color = "0.08 0.11 0.18"
  ) => {
    commands.push(
      `BT /${bold ? "F2" : "F1"} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${sanitizePdfText(text)}) Tj ET`
    );
  };

  const drawDivider = () => {
    commands.push(`0.78 0.82 0.89 RG 0.8 w 48 ${y} m 564 ${y} l S`);
    y -= 16;
  };

  // Header
  drawText(owner.name, 48, 22, true, "0.05 0.07 0.14");
  y -= 20;
  drawText(owner.designation, 48, 12, true, "0.06 0.52 0.42");
  y -= 16;
  drawText(
    `${owner.email}  |  ${owner.phone}  |  ${owner.location}`,
    48,
    9.5,
    false,
    "0.28 0.33 0.41"
  );
  y -= 14;
  drawText(
    `GitHub: ${owner.github}  |  LinkedIn: ${owner.linkedin}`,
    48,
    9,
    false,
    "0.28 0.33 0.41"
  );
  y -= 14;
  drawDivider();

  // Summary
  drawText("SUMMARY", 48, 11, true, "0.05 0.07 0.14");
  y -= 15;
  for (const line of wrapText(owner.aboutDescription, 92)) {
    drawText(line, 48, 9.5, false, "0.18 0.22 0.29");
    y -= 13;
  }
  y -= 6;
  drawDivider();

  // Experience
  drawText("EXPERIENCE", 48, 11, true, "0.05 0.07 0.14");
  y -= 16;
  for (const exp of experiences) {
    drawText(`${exp.title} - ${exp.company}`, 48, 10.5, true);
    drawText(exp.duration, 440, 9.5, false, "0.28 0.33 0.41");
    y -= 14;
    if (exp.summary) {
      for (const line of wrapText(exp.summary, 90)) {
        drawText(line, 56, 9, false, "0.22 0.27 0.35");
        y -= 12;
      }
    }
    y -= 4;
  }
  drawDivider();

  // Education
  drawText("EDUCATION", 48, 11, true, "0.05 0.07 0.14");
  y -= 16;
  for (const edu of education) {
    const scoreSuffix = edu.score ? ` (${edu.score})` : "";
    drawText(`${edu.title} - ${edu.institution}${scoreSuffix}`, 48, 10.5, true);
    drawText(edu.duration, 470, 9.5, false, "0.28 0.33 0.41");
    y -= 16;
  }
  drawDivider();

  // Skills
  drawText("TECHNICAL SKILLS", 48, 11, true, "0.05 0.07 0.14");
  y -= 15;
  const skillNames = skills.map((s) => s.name).join(", ");
  for (const line of wrapText(skillNames, 92)) {
    drawText(line, 48, 9.5, false, "0.18 0.22 0.29");
    y -= 13;
  }
  y -= 6;
  drawDivider();

  // Projects
  drawText("PROJECTS", 48, 11, true, "0.05 0.07 0.14");
  y -= 16;
  for (const proj of projects.slice(0, 4)) {
    if (y < 70) break;
    drawText(`${proj.name} (${proj.role})`, 48, 10, true);
    y -= 13;
    drawText(`Tools: ${proj.tools.join(", ")}`, 56, 8.8, false, "0.28 0.33 0.41");
    y -= 12;
    for (const line of wrapText(proj.description, 90)) {
      if (y < 52) break;
      drawText(line, 56, 9, false, "0.18 0.22 0.29");
      y -= 12;
    }
    y -= 4;
  }

  const streamContent = `${commands.join("\n")}\n`;
  const streamLength = Buffer.byteLength(streamContent, "utf8");

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${streamLength} >>\nstream\n${streamContent}endstream\nendobj\n`,
  ];

  const header = "%PDF-1.4\n";
  const parts: string[] = [header];
  const offsets: number[] = [0];
  let currentOffset = Buffer.byteLength(header, "utf8");

  for (const obj of objects) {
    offsets.push(currentOffset);
    parts.push(obj);
    currentOffset += Buffer.byteLength(obj, "utf8");
  }

  const xrefStart = currentOffset;
  const xrefLines = [
    `xref\n0 ${objects.length + 1}\n`,
    "0000000000 65535 f \n",
    ...offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`),
  ];

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from([...parts, ...xrefLines, trailer].join(""), "utf8");
}
