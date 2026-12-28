"use client";

import type { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
}

export function GlowCard({ children, className = "" }: GlowCardProps) {
  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--glow-x", `${x}px`);
    event.currentTarget.style.setProperty("--glow-y", `${y}px`);
  }

  return (
    <div onPointerMove={handlePointerMove} className={`glow-card ${className}`}>
      {children}
    </div>
  );
}
