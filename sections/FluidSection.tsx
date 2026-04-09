"use client";

import dynamic from "next/dynamic";

const FluidBackground = dynamic(
  () => import("@/components/FluidBackground"),
  { ssr: false }
);

export default function FluidSection() {
  return (
    <section
      id="fluid"
      className="relative w-full h-screen bg-neutral-1 overflow-hidden"
    >
      <FluidBackground />
    </section>
  );
}
