"use client";

import { useEffect, useRef } from "react";

export function useHeroLight() {
  const lightRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const el = lightRef.current;
    if (!el) return;

    // Initialize to center of viewport
    pos.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    target.current = { ...pos.current };

    const handleMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const handleClick = () => {
      const inner = el.querySelector(".light-orb") as HTMLElement | null;
      if (!inner) return;
      inner.style.filter = "blur(90px)";
      setTimeout(() => {
        inner.style.filter = "blur(75px)";
      }, 300);
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      const FACTOR = 0.04;
      pos.current.x = lerp(pos.current.x, target.current.x, FACTOR);
      pos.current.y = lerp(pos.current.y, target.current.y, FACTOR);

      el.style.left = `${pos.current.x}px`;
      el.style.top = `${pos.current.y}px`;

      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return lightRef;
}
