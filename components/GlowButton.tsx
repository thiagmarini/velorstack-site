"use client";

export function GlowButton({
  text = "Fale com a gente",
  href = "#contato",
  variant = "green",
  size = "md",
  arrowDir = "right",
}: {
  text?: string;
  href?: string;
  variant?: "green" | "dark";
  size?: "md" | "lg";
  arrowDir?: "right" | "down";
}) {
  const sizeClass = size === "lg"
    ? "px-8 py-2.5 text-base"
    : "px-6 py-1.5 text-sm";

  const btnClass =
    variant === "dark"
      ? `group relative inline-flex items-center justify-center rounded-md bg-neutral-2 ${sizeClass} font-semibold text-white transition-all duration-200 hover:bg-neutral-3 hover:shadow-lg hover:-translate-y-0.5 hover:shadow-primary-9/30`
      : `group relative inline-flex items-center justify-center rounded-md bg-[#59b85e] ${sizeClass} font-semibold text-neutral-1 transition-all duration-200 hover:bg-[#4daa52] hover:shadow-lg hover:-translate-y-0.5 hover:shadow-primary-9/30`;

  return (
    <div className="relative inline-flex items-center justify-center gap-4 group">
      {/* Outer glow — pulses on hover */}
      <div className="absolute inset-0 duration-1000 opacity-60 transition-all bg-gradient-to-r from-primary-7 via-primary-9 to-primary-11 rounded-md blur-lg filter group-hover:opacity-100 group-hover:duration-200 group-hover:blur-xl group-hover:scale-105" />
      {/* Flame/ember pulse ring */}
      <div className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: "0 0 18px 4px rgba(138,226,142,0.45), inset 0 0 10px 2px rgba(138,226,142,0.15)" }} />
      <a
        role="button"
        className={btnClass}
        title={text}
        href={href}
      >
        {/* Shine sweep — runs every 2.8s */}
        <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-md pointer-events-none">
          <span
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            style={{ animation: "shine-sweep 2.8s ease-in-out infinite" }}
          />
        </span>
        {text}
        {arrowDir === "down" ? (
          <svg
            viewBox="0 0 10 10"
            height="10"
            width="10"
            fill="none"
            className="mt-0.5 ml-2 -mr-1 stroke-white stroke-2"
          >
            <path
              d="M5 0v7"
              className="transition opacity-0 group-hover:opacity-100"
            />
            <path
              d="M1 3l4 4 4-4"
              className="transition group-hover:translate-y-[3px]"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 10 10"
            height="10"
            width="10"
            fill="none"
            className="mt-0.5 ml-2 -mr-1 stroke-white stroke-2"
          >
            <path
              d="M0 5h7"
              className="transition opacity-0 group-hover:opacity-100"
            />
            <path
              d="M1 1l4 4-4 4"
              className="transition group-hover:translate-x-[3px]"
            />
          </svg>
        )}
      </a>
    </div>
  );
}
