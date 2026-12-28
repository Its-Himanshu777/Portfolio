import { Code2, Mail, UserCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";
import { GitHubIcon, LinkedInIcon, XSocialIcon } from "@/components/SocialIcons";

export function HeroSection() {
  const { owner, coderProfile } = portfolioData;

  return (
    <section
      id="top"
      className="hero-grid-surface relative flex flex-col items-center justify-between py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-y-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left Intro */}
        <div className="order-2 flex flex-col items-start justify-center pb-6 lg:order-1 lg:col-span-6 lg:pb-0">
          <h1 className="font-display text-3xl font-bold leading-snug text-white md:text-4xl md:leading-[3.2rem] lg:text-[2.75rem] lg:leading-[3.5rem]">
            {owner.headlinePrefix}
            <br />
            {owner.headlineIntro}{" "}
            <span className="text-pink-500">{owner.name.toUpperCase()}</span>
            {owner.headlineMiddle}{" "}
            <span className="text-[#16f2b3]">{owner.designation}</span>.
          </h1>

          {/* Social Links */}
          <div className="my-8 flex items-center gap-5">
            <a
              href={owner.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-pink-500 transition-transform duration-300 hover:scale-125"
            >
              <GitHubIcon className="h-7 w-7" />
            </a>
            <a
              href={owner.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-pink-500 transition-transform duration-300 hover:scale-125"
            >
              <LinkedInIcon className="h-7 w-7" />
            </a>
            <a
              href={owner.x}
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
              className="text-pink-500 transition-transform duration-300 hover:scale-125"
            >
              <XSocialIcon className="h-6 w-6" />
            </a>
            <a
              href={owner.devto}
              target="_blank"
              rel="noreferrer"
              aria-label="Developer Blog"
              className="text-pink-500 transition-transform duration-300 hover:scale-125"
            >
              <Code2 className="h-7 w-7" />
            </a>
            <a
              href={`mailto:${owner.email}`}
              aria-label="Send email"
              className="text-pink-500 transition-transform duration-300 hover:scale-125"
            >
              <Mail className="h-7 w-7" />
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-violet-600 to-pink-500 p-[1px] transition-all duration-300 hover:from-pink-500 hover:to-violet-600"
            >
              <span className="flex items-center gap-2 rounded-full bg-[#0d1224] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:gap-3 md:px-8 md:py-3.5 md:text-sm">
                <span>Contact me</span>
                <UserCheck className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <ResumeDownloadButton fallbackHref={owner.resumeUrl} />
          </div>
        </div>

        {/* Right Code Editor Window */}
        <div className="coder-window-card order-1 lg:order-2 lg:col-span-6">
          <div className="coder-window-card__top-line">
            <span />
            <span />
          </div>

          <div className="flex items-center justify-between px-4 py-4 lg:px-8 lg:py-5">
            <div className="flex flex-row space-x-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-orange-400" />
              <span className="h-3 w-3 rounded-full bg-green-200" />
            </div>
            <span className="font-mono text-xs text-slate-400">coder.ts</span>
          </div>

          <div className="overflow-x-auto border-t-[2px] border-indigo-900 px-4 py-5 lg:px-8 lg:py-7">
            <code className="font-mono text-xs leading-relaxed md:text-sm lg:text-[15px]">
              <div className="whitespace-nowrap">
                <span className="mr-2 text-pink-500">const</span>
                <span className="mr-2 text-white">coder</span>
                <span className="mr-2 text-pink-500">=</span>
                <span className="text-gray-400">{"{"}</span>
              </div>
              <div className="whitespace-nowrap">
                <span className="ml-4 mr-2 text-white lg:ml-8">name:</span>
                <span className="text-gray-400">&apos;</span>
                <span className="text-amber-300">{coderProfile.name}</span>
                <span className="text-gray-400">&apos;,</span>
              </div>
              <div className="ml-4 mr-2 lg:ml-8">
                <span className="text-white">skills:</span>{" "}
                <span className="text-gray-400">[</span>
                {coderProfile.skills.map((skill, idx) => (
                  <span key={skill}>
                    <span className="text-gray-400">&apos;</span>
                    <span className="text-amber-300">{skill}</span>
                    <span className="text-gray-400">&apos;</span>
                    {idx < coderProfile.skills.length - 1 && (
                      <span className="text-gray-400">, </span>
                    )}
                  </span>
                ))}
                <span className="text-gray-400">],</span>
              </div>
              <div>
                <span className="ml-4 mr-2 text-white lg:ml-8">hardWorker:</span>
                <span className="text-orange-400">{String(coderProfile.hardWorker)}</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 mr-2 text-white lg:ml-8">quickLearner:</span>
                <span className="text-orange-400">{String(coderProfile.quickLearner)}</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 mr-2 text-white lg:ml-8">problemSolver:</span>
                <span className="text-orange-400">{String(coderProfile.problemSolver)}</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 mr-2 text-green-400 lg:ml-8">hireable:</span>
                <span className="text-orange-400">function</span>
                <span className="text-gray-400">() {"{"}</span>
              </div>
              <div>
                <span className="ml-8 mr-2 text-orange-400 lg:ml-16">return</span>
                <span className="text-gray-400">(</span>
              </div>
              <div>
                <span className="ml-12 text-cyan-400 lg:ml-24">this.</span>
                <span className="mr-2 text-white">hardWorker</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 text-cyan-400 lg:ml-24">this.</span>
                <span className="mr-2 text-white">problemSolver</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 text-cyan-400 lg:ml-24">this.</span>
                <span className="mr-2 text-white">skills.length</span>
                <span className="mr-2 text-amber-300">&gt;=</span>
                <span className="text-orange-400">{coderProfile.minSkillsCount}</span>
              </div>
              <div>
                <span className="ml-8 text-gray-400 lg:ml-16">);</span>
              </div>
              <div>
                <span className="ml-4 text-gray-400 lg:ml-8">{"}"}</span>
              </div>
              <div>
                <span className="text-gray-400">{"};"}</span>
              </div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}
