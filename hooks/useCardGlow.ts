"use client";

import { useRef, useCallback } from "react";

interface UseCardGlowReturn {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseLeave: () => void;
}

export function useCardGlow(): UseCardGlowReturn {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapperRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPct = (x / rect.width) * 100;
    const yPct = (y / rect.height) * 100;

    // Angle from center for conic gradient
    const dx = x - rect.width / 2;
    const dy = y - rect.height / 2;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;

    el.style.setProperty("--mouse-x", `${xPct}%`);
    el.style.setProperty("--mouse-y", `${yPct}%`);
    el.style.setProperty("--gradient-angle", `${angle}deg`);
    el.style.setProperty("--glow-x", `${xPct}%`);
    el.style.setProperty("--glow-y", `${yPct}%`);
  }, []);

  const onMouseLeave = useCallback(() => {
    const el = wrapperRef.current;
    if (!el) return;
    el.style.setProperty("--mouse-x", "50%");
    el.style.setProperty("--mouse-y", "50%");
    el.style.setProperty("--gradient-angle", "135deg");
    el.style.setProperty("--glow-x", "50%");
    el.style.setProperty("--glow-y", "50%");
  }, []);

  return { wrapperRef, onMouseMove, onMouseLeave };
}
