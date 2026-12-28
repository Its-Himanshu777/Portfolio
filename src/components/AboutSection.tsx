"use client";

import Image from "next/image";
import { useState } from "react";
import { Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const { owner } = portfolioData;
  const [imageError, setImageError] = useState(false);
  const showProfileImage = Boolean(owner.profileImage) && !imageError;

  return (
    <section
      id="about"
      className="relative mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:my-20 lg:px-10"
    >
      {/* Vertical Side Label (desktop) */}
      <div className="absolute right-4 top-12 hidden flex-col items-center lg:flex">
        <span className="rotate-90 rounded-md bg-[#1a1443] px-5 py-2 text-base font-medium tracking-widest text-white">
          ABOUT ME
        </span>
        <span className="mt-14 h-36 w-[2px] bg-[#1a1443]" />
      </div>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 lg:pr-16">
        <div className="order-2 lg:order-1">
          <p className="mb-5 font-mono text-xl font-medium uppercase text-[#16f2b3]">
            {owner.aboutTitle}
          </p>
          <p className="text-sm leading-relaxed text-gray-200 lg:text-lg lg:leading-relaxed">
            {owner.aboutDescription}
          </p>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          {showProfileImage ? (
            <div className="group relative h-72 w-72 overflow-hidden rounded-lg border border-[#1b2c68a0] bg-[#101123] shadow-lg sm:h-80 sm:w-80">
              <Image
                src={owner.profileImage}
                alt={owner.name}
                width={320}
                height={320}
                priority
                onError={() => setImageError(true)}
                className="h-full w-full cursor-pointer rounded-lg object-cover object-top grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
              />
            </div>
          ) : (
            <div className="group relative flex h-72 w-72 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#1b2c68a0] bg-gradient-to-br from-[#1a1443] via-[#0d1224] to-[#0a0d37] p-6 grayscale transition-all duration-700 hover:scale-105 hover:grayscale-0 sm:h-80 sm:w-80">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-pink-500/20 blur-2xl" />
              <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-[#16f2b3]/20 blur-2xl" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-[#16f2b3]/40 bg-[#0d1224] shadow-lg shadow-[#16f2b3]/10">
                <span className="font-display text-3xl font-bold tracking-wider text-[#16f2b3]">
                  {owner.initials}
                </span>
              </div>
              <p className="mt-5 font-display text-lg font-semibold text-white">
                {owner.name}
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-pink-400">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                {owner.designation}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {["Next.js 16", "React 19", "Docker"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#2a2e5a] bg-[#0d1224]/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
