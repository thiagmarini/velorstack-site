import React from "react";

interface SectionLabelProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export default function SectionLabel({
  children,
  icon,
  className = "",
}: SectionLabelProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 bg-neutral-2 border border-neutral-4 rounded-full px-3.5 py-1.5 ${className}`}
    >
      {icon && (
        <span className="text-primary-11 flex-shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="font-sans text-xs font-semibold uppercase tracking-widest text-neutral-10">
        {children}
      </span>
    </div>
  );
}
