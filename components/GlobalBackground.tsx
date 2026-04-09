"use client";

import React, { useEffect, useState } from "react";
import { Spotlight, GridBackground } from "@/components/Spotlight";

export default function GlobalBackground() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div
      className="global-bg fixed inset-0 pointer-events-none transition-opacity duration-[800ms]"
      style={{
        zIndex: 0,
        background: "linear-gradient(to bottom, var(--color-neutral-2), var(--color-neutral-1))",
      }}
      aria-hidden="true"
    >
      <Spotlight
        width={isMobile ? 220 : 560}
        smallWidth={isMobile ? 80 : 240}
        xOffset={isMobile ? 30 : 100}
        translateY={isMobile ? -280 : -350}
        hideMirror={isMobile}
      />
      <GridBackground />
    </div>
  );
}
