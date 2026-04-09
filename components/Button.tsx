"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  as?: "button" | "a";
  href?: string;
}

export default function Button({
  variant = "primary",
  children,
  className = "",
  as: Tag = "button",
  href,
  ...props
}: ButtonProps) {
  const baseClasses =
    "relative inline-flex items-center justify-center gap-2 font-sans font-semibold text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-9 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-1 cursor-pointer select-none whitespace-nowrap";

  if (variant === "primary") {
    return (
      <div
        className="relative rounded-lg p-[1.5px] group"
        style={{
          background:
            "conic-gradient(from var(--button-gradient-angle, 135deg), #8ae28e, #6fcf74, #4caf50, #8ae28e)",
          animation: "button-gradient-rotate 3s linear infinite",
        }}
      >
        {Tag === "a" ? (
          <a
            href={href}
            className={`${baseClasses} rounded-[6px] bg-neutral-1 px-5 py-2.5 text-neutral-12 hover:bg-neutral-2 ${className}`}
          >
            {children}
          </a>
        ) : (
          <button
            className={`${baseClasses} rounded-[6px] bg-neutral-1 px-5 py-2.5 text-neutral-12 hover:bg-neutral-2 ${className}`}
            {...props}
          >
            {children}
          </button>
        )}
      </div>
    );
  }

  // Secondary / ghost variant
  if (Tag === "a") {
    return (
      <a
        href={href}
        className={`${baseClasses} rounded-lg border border-neutral-6 bg-transparent px-5 py-2.5 text-neutral-11 hover:border-neutral-7 hover:text-neutral-12 hover:bg-neutral-3 ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${baseClasses} rounded-lg border border-neutral-6 bg-transparent px-5 py-2.5 text-neutral-11 hover:border-neutral-7 hover:text-neutral-12 hover:bg-neutral-3 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
