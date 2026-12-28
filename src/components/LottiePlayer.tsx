"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

interface LottiePlayerProps {
  animationData: object;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function LottiePlayer({
  animationData,
  loop = true,
  autoplay = true,
  className = "",
  ariaLabel = "Decorative vector animation",
}: LottiePlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isMounted = true;
    let animation: AnimationItem | null = null;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("lottie-web")
      .then((lottieModule) => {
        if (!isMounted || !containerRef.current) return;
        const lottie = lottieModule.default;

        animation = lottie.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop: prefersReducedMotion ? false : loop,
          autoplay: prefersReducedMotion ? false : autoplay,
          animationData,
          rendererSettings: {
            preserveAspectRatio: "xMidYMid meet",
          },
        });

        if (prefersReducedMotion) {
          animation.goToAndStop(0, true);
        }
      })
      .catch((error) => {
        console.error("Failed to initialize Lottie animation:", error);
      });

    return () => {
      isMounted = false;
      animation?.destroy();
    };
  }, [animationData, autoplay, loop]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      className={className}
    />
  );
}
