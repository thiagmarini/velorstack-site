"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const GenerativeArtScene = dynamic(
  () =>
    import("@/components/GenerativeArtScene").then(
      (mod) => mod.GenerativeArtScene
    ),
  { ssr: false }
);

interface AnomalyProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

export default function AnomalySection({
  title = "Observation Log: Anomaly 7",
  subtitle = "Matter in a state of constant, beautiful flux.",
  description = "A new form of digital existence has been observed. It responds to stimuli, changes form, and exudes an unknown energy. Further study is required.",
}: AnomalyProps) {
  return (
    <section
      id="anomaly"
      className="relative w-full h-screen bg-neutral-1 text-neutral-12 overflow-hidden"
    >
      <Suspense
        fallback={<div className="w-full h-full bg-neutral-1" />}
      >
        <GenerativeArtScene />
      </Suspense>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-1 via-neutral-1/70 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-end h-full pb-20 md:pb-32 text-center">
        <div className="max-w-3xl px-4">
          <h2 className="text-sm font-mono tracking-widest text-primary-9/80 uppercase">
            {title}
          </h2>
          <p className="mt-4 font-heading font-medium text-3xl md:text-5xl leading-tight text-neutral-12">
            {subtitle}
          </p>
          <p className="mt-6 max-w-xl mx-auto text-base leading-relaxed text-neutral-10">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
