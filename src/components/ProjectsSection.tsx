import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

function ProjectCodeCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const topOffset = 88 + index * 24;

  return (
    <div
      style={{ top: `${topOffset}px` }}
      className="sticky-project-card"
    >
      <div className="coder-window-card shadow-[0_0_30px_0_rgba(0,0,0,0.45)] transition-all duration-500">
        <div className="coder-window-card__top-line">
          <span />
          <span />
        </div>

        <div className="relative flex items-center justify-between px-4 py-3 lg:px-8 lg:py-4">
          <div className="flex flex-row space-x-1.5 lg:space-x-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400 lg:h-3 lg:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400 lg:h-3 lg:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-200 lg:h-3 lg:w-3" />
          </div>

          <p className="text-center font-display text-sm font-medium text-[#16f2b3] sm:text-base lg:text-xl">
            {project.name}
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="rounded-md border border-[#2a2e5a] p-1.5 text-slate-300 transition hover:border-[#16f2b3] hover:text-[#16f2b3]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                aria-label={`${project.name} preview`}
                className="rounded-md border border-[#2a2e5a] p-1.5 text-slate-300 transition hover:border-pink-500 hover:text-pink-400"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 py-5 lg:px-8 lg:py-7">
          <code className="font-mono text-xs leading-relaxed md:text-sm lg:text-[15px]">
            <div>
              <span className="mr-2 text-pink-500">const</span>
              <span className="mr-2 text-white">project</span>
              <span className="mr-2 text-pink-500">=</span>
              <span className="text-gray-400">{"{"}</span>
            </div>
            <div>
              <span className="ml-4 mr-2 text-white lg:ml-8">name:</span>
              <span className="text-gray-400">&apos;</span>
              <span className="text-amber-300">{project.name}</span>
              <span className="text-gray-400">&apos;,</span>
            </div>
            <div className="ml-4 mr-2 lg:ml-8">
              <span className="text-white">tools:</span>{" "}
              <span className="text-gray-400">[</span>
              {project.tools.map((tool, toolIdx) => (
                <span key={tool}>
                  <span className="text-amber-300">&apos;{tool}&apos;</span>
                  {toolIdx < project.tools.length - 1 && (
                    <span className="text-gray-400">, </span>
                  )}
                </span>
              ))}
              <span className="text-gray-400">],</span>
            </div>
            <div>
              <span className="ml-4 mr-2 text-white lg:ml-8">myRole:</span>
              <span className="text-orange-400">&apos;{project.role}&apos;</span>
              <span className="text-gray-400">,</span>
            </div>
            <div className="ml-4 mr-2 lg:ml-8">
              <span className="text-white">Description:</span>{" "}
              <span className="text-cyan-400">&apos;{project.description}&apos;</span>
              <span className="text-gray-400">,</span>
            </div>
            <div>
              <span className="text-gray-400">{"};"}</span>
            </div>
          </code>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-20 mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-10"
    >
      <div className="sticky top-16 z-10 bg-[#0d1224]/80 py-2 backdrop-blur-sm">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
        <div className="relative mt-6 flex items-center justify-start">
          <span className="w-fit rounded-md bg-[#1a1443] px-5 py-2.5 text-xl font-medium tracking-wider text-white">
            PROJECTS
          </span>
          <span className="h-[2px] flex-1 bg-[#1a1443]" />
        </div>
      </div>

      <div className="pt-14 pb-10">
        <div className="flex flex-col gap-8">
          {portfolioData.projects.map((project, index) => (
            <ProjectCodeCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
