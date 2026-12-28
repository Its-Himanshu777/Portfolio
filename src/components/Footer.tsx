import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-[#353951] bg-[#0d1224] text-white">
      <div className="section-divider" />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row lg:px-10">
        <p className="text-center text-sm text-slate-300 md:text-left">
          &copy; Developer Portfolio by{" "}
          <a
            href="#top"
            className="text-[#16f2b3] transition hover:underline"
          >
            {portfolioData.owner.name}
          </a>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
          <span className="font-mono">
            Next.js 16 · React 19 · Tailwind v4 · SASS · Lottie · Axios · Nodemailer · Docker
          </span>
          <a
            href="#top"
            aria-label="Scroll to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 text-white transition hover:scale-110"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
