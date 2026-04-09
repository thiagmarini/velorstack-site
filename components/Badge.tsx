"use client";

import React from "react";

interface BadgeProps {
  leftText: string;
  rightText: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function Badge({
  leftText,
  rightText,
  className = "",
  style,
}: BadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 bg-neutral-1 border border-neutral-4 rounded-full pl-4 pr-2 py-1.5 cursor-pointer hover:scale-105 transition-transform duration-300 ${className}`}
      style={style}
    >
      <span className="font-sans text-sm text-neutral-11">{leftText}</span>
      <span className="flex items-center gap-1.5 bg-neutral-3 rounded-full px-3 py-1">
        <span className="font-sans text-sm font-semibold text-primary-11">
          {rightText}
        </span>
        {/* Animated arrow icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary-11 animate-bounce-arrow"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
    </div>
  );
}
