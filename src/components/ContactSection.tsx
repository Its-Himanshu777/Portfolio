import { AtSign, Code2, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ContactForm } from "@/components/ContactForm";
import { GitHubIcon, LinkedInIcon, XSocialIcon } from "@/components/SocialIcons";

export function ContactSection() {
  const { owner } = portfolioData;

  return (
    <section
      id="contact"
      className="relative mx-auto my-12 max-w-7xl px-4 text-white sm:px-6 lg:my-24 lg:px-10"
    >
      <div className="section-divider mb-12" />

      {/* Vertical Side Label (desktop) */}
      <div className="absolute right-4 top-28 hidden flex-col items-center lg:flex">
        <span className="rotate-90 rounded-md bg-[#1a1443] px-5 py-2 text-base font-medium tracking-widest text-white">
          CONTACT
        </span>
        <span className="mt-14 h-36 w-[2px] bg-[#1a1443]" />
      </div>

      <p className="mb-5 font-mono text-xl font-medium uppercase text-[#16f2b3]">
        Contact with me
      </p>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 lg:pr-16">
        <ContactForm />

        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8b98a5] text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-[#16f2b3]">
              <AtSign className="h-5 w-5" aria-hidden="true" />
            </span>
            <a
              href={`mailto:${owner.email}`}
              className="text-base text-slate-200 transition hover:text-[#16f2b3] md:text-lg"
            >
              {owner.email}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8b98a5] text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-[#16f2b3]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-base text-slate-200 md:text-lg">{owner.phone}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8b98a5] text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-[#16f2b3]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-base text-slate-200 md:text-lg">{owner.location}</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <a
              href={owner.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8b98a5] text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-[#16f2b3]"
            >
              <GitHubIcon className="h-6 w-6" />
            </a>
            <a
              href={owner.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8b98a5] text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-[#16f2b3]"
            >
              <LinkedInIcon className="h-6 w-6" />
            </a>
            <a
              href={owner.x}
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8b98a5] text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-[#16f2b3]"
            >
              <XSocialIcon className="h-5 w-5" />
            </a>
            <a
              href={owner.devto}
              target="_blank"
              rel="noreferrer"
              aria-label="Dev.to"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8b98a5] text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-[#16f2b3]"
            >
              <Code2 className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
