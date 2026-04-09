"use client";

import { useEffect, useRef } from "react";

export default function ScrollBlur() {
  const topRef    = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const scrollTop  = window.scrollY;
      const maxScroll  = document.documentElement.scrollHeight - window.innerHeight;

      // Top band: invisible when at very top (nothing to peek above)
      if (topRef.current) {
        topRef.current.style.opacity = String(Math.min(scrollTop / 60, 1));
      }

      // Bottom band: invisible when at very bottom (nothing to peek below)
      if (bottomRef.current) {
        const distFromBottom = maxScroll - scrollTop;
        bottomRef.current.style.opacity = String(Math.min(distFromBottom / 60, 1));
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const shared: React.CSSProperties = {
    backdropFilter:       "blur(9px)",
    WebkitBackdropFilter: "blur(9px)",
    pointerEvents:        "none",
    willChange:           "opacity",
  };

  return (
    <>
      {/* Top blur band */}
      <div
        ref={topRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-40 h-20"
        style={{
          ...shared,
          opacity: 0,
          maskImage:         "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)",
          WebkitMaskImage:   "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)",
        }}
      />

      {/* Bottom blur band */}
      <div
        ref={bottomRef}
        aria-hidden="true"
        className="fixed bottom-0 left-0 right-0 z-40 h-20"
        style={{
          ...shared,
          opacity: 0,
          maskImage:         "linear-gradient(to top, black 0%, black 35%, transparent 100%)",
          WebkitMaskImage:   "linear-gradient(to top, black 0%, black 35%, transparent 100%)",
        }}
      />
    </>
  );
}
