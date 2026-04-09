"use client";

import dynamic from "next/dynamic";

const WebGPUScene = dynamic(() => import("@/components/WebGPUScene"), {
  ssr: false,
  loading: () => (
    <div className="h-svh w-full bg-neutral-1" />
  ),
});

export default function WebGPUSection() {
  return (
    <section id="webgpu" className="relative w-full bg-neutral-1 overflow-hidden">
      <WebGPUScene />
    </section>
  );
}
