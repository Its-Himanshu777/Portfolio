"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, LayoutGrid } from "lucide-react";
import {
  portfolioData,
  type SkillCategory,
  type SkillItem,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillIcon } from "@/components/SkillIcons";

type CategoryFilter = "All" | SkillCategory;

const categories: CategoryFilter[] = [
  "All",
  "Frontend",
  "Backend & Data",
  "DevOps & Tools",
];

function SkillMarqueeCard({ skill }: { skill: SkillItem }) {
  return (
    <div className="group m-2 flex h-fit w-36 min-w-fit cursor-pointer flex-col items-center justify-center rounded-lg transition-all duration-300 hover:scale-110 sm:m-4">
      <div className="h-full w-full rounded-lg border border-[#1f223c] bg-[#11152c] shadow-none transition-all duration-300 group-hover:border-violet-500">
        <div className="-translate-y-[1px] flex justify-center">
          <div className="w-3/4">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-2.5 p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#0d1224]">
            <SkillIcon iconKey={skill.iconKey} className="h-8 w-8" />
          </div>
          <p className="whitespace-nowrap text-sm font-medium text-white sm:text-base">
            {skill.name}
          </p>
          <span className="font-mono text-[11px] text-[#16f2b3]">{skill.version}</span>
        </div>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [showGrid, setShowGrid] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");

  const repeatedSkills = [...portfolioData.skills, ...portfolioData.skills];
  const filteredSkills =
    selectedCategory === "All"
      ? portfolioData.skills
      : portfolioData.skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative z-20 mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-10"
    >
      <div className="section-divider mb-6" />
      <SectionHeading title="Skills" />

      {/* Continuous Marquee View */}
      <div className="skills-marquee my-8 w-full py-2">
        <div className="skills-marquee__track">
          {repeatedSkills.map((skill, idx) => (
            <SkillMarqueeCard key={`${skill.name}-${idx}`} skill={skill} />
          ))}
        </div>
      </div>

      {/* Toggleable Categorized Grid View */}
      <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-[#1f223c] pt-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <LayoutGrid className="h-4 w-4 text-[#16f2b3]" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
            Categorized Skills Grid ({portfolioData.skills.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowGrid((prev) => !prev)}
          aria-expanded={showGrid}
          className="inline-flex items-center gap-2 rounded-full border border-[#2a2e5a] bg-[#11152c] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-violet-500 hover:text-[#16f2b3]"
        >
          <span>{showGrid ? "Hide Grid View" : "Show Grid View"}</span>
          {showGrid ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {showGrid && (
        <div className="mt-6">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-6 flex flex-wrap justify-center gap-2 sm:justify-start"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-sm"
                      : "border border-[#2a2e5a] bg-[#11152c] text-slate-300 hover:border-violet-500/70 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredSkills.map((skill) => (
              <article
                key={skill.name}
                className="group relative flex flex-col items-center justify-center rounded-xl border border-[#1f223c] bg-[#11152c] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-violet-500"
              >
                <div className="absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-70" />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#0d1224] transition-transform duration-300 group-hover:scale-110">
                  <SkillIcon iconKey={skill.iconKey} className="h-8 w-8" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-white sm:text-base">
                  {skill.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#16f2b3]">
                  {skill.version}
                </p>
                <span className="mt-2 rounded-md border border-[#2a2e5a] bg-[#0d1224] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                  {skill.category}
                </span>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
