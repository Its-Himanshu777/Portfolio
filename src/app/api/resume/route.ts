import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { buildPortfolioResumePdf } from "@/lib/resumePdf";

export const dynamic = "force-dynamic";

const DOWNLOAD_FILENAME = "Himanshu_Tripathi_Resume.pdf";

export async function GET() {
  const publicDir = path.join(process.cwd(), "public");
  const candidatePaths = [
    path.join(publicDir, "resume.pdf"),
    path.join(publicDir, "Resume.pdf"),
    path.join(publicDir, DOWNLOAD_FILENAME),
  ];

  let pdfBuffer: Buffer | null = null;

  for (const filePath of candidatePaths) {
    try {
      pdfBuffer = await fs.readFile(filePath);
      break;
    } catch {
      // Fall back to next candidate or generated PDF
    }
  }

  if (!pdfBuffer) {
    pdfBuffer = buildPortfolioResumePdf();
  }

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${DOWNLOAD_FILENAME}"`,
      "Cache-Control": "no-store",
    },
  });
}
