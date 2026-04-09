"use client";

import React from "react";
import { useCardGlow } from "@/hooks/useCardGlow";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  body: string;
  className?: string;
}

export default function FeatureCard({
  icon,
  title,
  body,
  className = "",
}: FeatureCardProps) {
  const { wrapperRef, onMouseMove, onMouseLeave } = useCardGlow();

  return (
    /* Outer wrapper — 1.5px gradient border via pseudo-element */
    <div
      ref={wrapperRef}
      className={`feature-card-group relative rounded-lg p-[1.5px] h-full ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={
        {
          "--mouse-x": "50%",
          "--mouse-y": "50%",
          "--gradient-angle": "135deg",
          "--glow-x": "50%",
          "--glow-y": "50%",
          background: "#1a1a1a",
        } as React.CSSProperties
      }
    >
      {/* Gradient border pseudo layer */}
      <div className="feature-card-border" aria-hidden="true" />

      {/* Inner card */}
      <div className="relative bg-neutral-3 rounded-[6.5px] px-8 py-6 h-full overflow-hidden flex flex-col gap-10">
        {/* Inner glow overlay */}
        <div className="feature-card-glow" aria-hidden="true" />

        {/* Icon */}
        <div className="w-10 h-10 rounded-md border border-neutral-6 flex items-center justify-center text-primary-11 flex-shrink-0 z-10">
          {icon}
        </div>

        {/* Text */}
        <div className="flex flex-col gap-3 z-10">
          <h3 className="font-heading text-lg font-semibold text-neutral-12 leading-snug">
            {title}
          </h3>
          <p className="font-sans text-sm text-neutral-10 leading-6">{body}</p>
        </div>
      </div>
    </div>
  );
}
