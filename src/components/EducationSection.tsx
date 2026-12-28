"use client";

import { useState } from "react";
import { Award, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { educationOrbAnimation } from "@/data/animations/lottieAnimations";
import { GlowCard } from "@/components/GlowCard";
import { LottiePlayer } from "@/components/LottiePlayer";
import { Education3DScene } from "@/components/Education3DScene";
import { SectionHeading } from "@/components/SectionHeading";

export function EducationSection() {
  const [visualMode, setVisualMode] = useState<"3d" | "lottie">("3d");

  return (
    <section
      id="education"
      className="relative z-20 mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-10"
    >
      <div className="section-divider mb-6" />
      <SectionHeading title="Education" />

      <div className="py-6 lg:py-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-center justify-center gap-3">
            {visualMode === "3d" ? (
              <Education3DScene />
            ) : (
              <LottiePlayer
                animationData={educationOrbAnimation}
                className="h-72 w-full max-w-sm sm:h-80"
                ariaLabel="Education and learning geometric Lottie animation"
              />
            )}

            <div
              role="group"
              aria-label="Switch Education visual style"
              className="inline-flex items-center gap-1 rounded-full border border-[#2a2e5a] bg-[#101123] p-1"
            >
              <button
                type="button"
                onClick={() => setVisualMode("3d")}
                aria-pressed={visualMode === "3d"}
                className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-medium transition ${
                  visualMode === "3d"
                    ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                3D WebGL
              </button>
              <button
                type="button"
                onClick={() => setVisualMode("lottie")}
                aria-pressed={visualMode === "lottie"}
                className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-medium transition ${
                  visualMode === "lottie"
                    ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Lottie
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {portfolioData.education.map((edu) => (
              <GlowCard key={edu.id} className="p-4 text-white sm:p-5">
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-xs text-[#16f2b3] sm:text-sm">
                      {edu.duration}
                    </p>
                    {edu.score && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16f2b3]/35 bg-[#16f2b3]/10 px-3 py-0.5 font-mono text-xs font-medium text-[#16f2b3]">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.score}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-x-6 px-2 py-4">
                    <div className="shrink-0 text-violet-400 transition-transform duration-300 hover:scale-110">
                      <GraduationCap className="h-9 w-9" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-base font-medium uppercase sm:text-xl">
                        {edu.title}
                      </h3>
                      <p className="text-sm text-slate-300 sm:text-base">
                        {edu.institution}
                      </p>
                      {edu.highlights && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                          {edu.highlights}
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
