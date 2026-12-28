"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { downloadResumePdf } from "@/lib/apiClient";

interface ResumeDownloadButtonProps {
  fallbackHref: string;
}

export function ResumeDownloadButton({ fallbackHref }: ResumeDownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);

  async function handleDownload(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (downloading) return;

    setDownloading(true);
    try {
      const blob = await downloadResumePdf();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "Himanshu_Tripathi_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    } catch {
      window.location.assign(fallbackHref);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <a
      href={fallbackHref}
      download="Himanshu_Tripathi_Resume.pdf"
      onClick={handleDownload}
      aria-busy={downloading}
      className="sass-gradient-cta flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:gap-3 md:px-8 md:py-3.5 md:text-sm"
    >
      <span>{downloading ? "Downloading..." : "Get Resume"}</span>
      {downloading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <Download className="h-4 w-4" aria-hidden="true" />
      )}
    </a>
  );
}
