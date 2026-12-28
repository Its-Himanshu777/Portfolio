"use client";

import { UserCog } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GlowCard } from "@/components/GlowCard";
import { Experience3DScene } from "@/components/Experience3DScene";
import { SectionHeading } from "@/components/SectionHeading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-20 mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-10"
    >
      <div className="section-divider mb-6" />
      <SectionHeading title="Experiences" />

      <div className="py-6 lg:py-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex items-center justify-center">
            <Experience3DScene />
          </div>

          <div className="flex flex-col gap-6">
            {portfolioData.experiences.map((exp) => (
              <GlowCard key={exp.id} className="p-4 text-white sm:p-5">
                <div className="relative z-10">
                  <div className="flex justify-center">
                    <p className="font-mono text-xs text-[#16f2b3] sm:text-sm">
                      {exp.duration}
                    </p>
                  </div>
                  <div className="flex items-center gap-x-6 px-2 py-4">
                    <div className="shrink-0 text-violet-400 transition-transform duration-300 hover:scale-110">
                      <UserCog className="h-9 w-9" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-base font-medium uppercase sm:text-xl">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-slate-300 sm:text-base">{exp.company}</p>
                      {exp.summary && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                          {exp.summary}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
