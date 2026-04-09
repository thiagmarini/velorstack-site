"use client";

import { useEffect, useRef } from "react";

export function useTimelineScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const progressLine = progressRef.current;
    if (!container || !progressLine) return;

    const steps = Array.from(
      container.querySelectorAll<HTMLElement>("[data-step]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const step = entry.target as HTMLElement;
          const circle = step.querySelector<HTMLElement>("[data-step-circle]");
          const content = step.querySelector<HTMLElement>("[data-step-content]");

          if (entry.isIntersecting) {
            circle?.classList.add("active");
            content?.classList.add("active");
          } else {
            circle?.classList.remove("active");
            content?.classList.remove("active");
          }
        });
      },
      { threshold: 0.35, rootMargin: "0px 0px -15% 0px" }
    );

    steps.forEach((step) => observer.observe(step));

    // Scroll progress line
    const updateProgress = () => {
      if (!container || !progressLine) return;
      const rect = container.getBoundingClientRect();
      const viewH = window.innerHeight;
      const totalH = container.offsetHeight;
      const scrolled = Math.max(0, viewH * 0.4 - rect.top);
      const pct = Math.min(1, scrolled / totalH);
      progressLine.style.height = `${pct * 100}%`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  return { containerRef, progressRef };
}
