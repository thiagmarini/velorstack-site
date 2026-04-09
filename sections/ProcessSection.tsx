"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import { useTimelineScroll } from "@/hooks/useTimelineScroll";
import { EASE } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

const sectionVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)", scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

const STEP_ICONS = [
  // Diagnóstico — magnifying glass
  <svg key="0" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  // Arquitetura — layout
  <svg key="1" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>,
  // Dev — code
  <svg key="2" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  // Entrega — rocket
  <svg key="3" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>,
];

interface StepItem {
  number: string;
  title: string;
  body: string;
}

export default function ProcessSection() {
  const { containerRef, progressRef } = useTimelineScroll();
  const { t } = useLanguage();
  const steps = t.process.steps as readonly StepItem[];

  return (
    <section
      id="processo"
      className="py-20 px-6 lg:py-[140px] lg:px-10 border-b border-neutral-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20">
          {/* Left — sticky panel */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="col-span-1 lg:col-span-2 lg:sticky lg:top-[30vh] self-start flex flex-col gap-6"
          >
            <SectionLabel
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="m2 17 10 5 10-5" />
                  <path d="m2 12 10 5 10-5" />
                </svg>
              }
            >
              {t.process.label}
            </SectionLabel>

            <h2 className="font-heading font-medium text-4xl text-neutral-12 leading-[1.2] tracking-tight">
              {t.process.title}
            </h2>

            <p className="font-sans text-base text-neutral-10 leading-7">
              {t.process.description}
            </p>

            <a
              href="#contato"
              className="hidden items-center gap-2 font-sans text-sm text-primary-11 hover:text-primary-10 transition-colors group w-fit font-semibold"
            >
              {t.process.cta}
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
                className="group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          {/* Right — timeline */}
          <div
            ref={containerRef}
            className="col-span-1 lg:col-span-3 relative"
            aria-label="Etapas do processo"
          >
            {/* Vertical center line */}
            <div
              className="absolute left-1/2 top-0 bottom-0 w-[1.5px] bg-neutral-4"
              style={{ transform: "translateX(-50%)" }}
              aria-hidden="true"
            >
              {/* Progress overlay */}
              <div
                ref={progressRef}
                className="absolute top-0 left-0 right-0 bg-primary-9 h-0 transition-[height] duration-200"
                style={{ transitionTimingFunction: "ease-out" }}
              />
            </div>

            {/* Steps */}
            <div className="flex flex-col gap-16">
              {steps.map((step, i) => (
                <Reveal key={i} delay={i * 0.12}>
                <div
                  data-step
                  className="relative flex flex-row items-start gap-0 pl-0"
                >
                  {/* Left side: hidden on mobile, shown on desktop for even steps */}
                  <div className="hidden lg:block w-[calc(50%-20px)] pr-8 text-right self-center">
                    {i % 2 === 0 && (
                      <StepContent step={step} side="right" index={i} />
                    )}
                  </div>

                  {/* Circle */}
                  <div className="static flex items-start justify-center flex-shrink-0 w-10">
                    <button
                      data-step-circle
                      className="timeline-step-circle w-10 h-10 rounded-full border-2 border-neutral-6 bg-neutral-3 flex items-center justify-center text-neutral-10 flex-shrink-0 z-10 relative"
                      aria-label={`Etapa ${step.number}: ${step.title}`}
                      tabIndex={0}
                    >
                      {STEP_ICONS[i]}
                    </button>
                  </div>

                  {/* Right side: on mobile always show, on desktop only for odd steps */}
                  <div className="flex-1 lg:w-[calc(50%-20px)] pl-4 lg:pl-8 self-center">
                    {/* Mobile: always show */}
                    <div className="block lg:hidden">
                      <StepContent step={step} side="left" index={i} />
                    </div>
                    {/* Desktop: show on odd steps */}
                    {i % 2 !== 0 && (
                      <div className="hidden lg:block" data-step-content>
                        <StepContent step={step} side="left" index={i} />
                      </div>
                    )}
                  </div>
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepContent({
  step,
  side,
  index,
}: {
  step: StepItem;
  side: "left" | "right";
  index: number;
}) {
  return (
    <div
      className={`timeline-step-content bg-neutral-3 border border-neutral-4 rounded-xl p-6 flex flex-col gap-3 ${
        side === "right" ? "text-right" : "text-left"
      }`}
    >
      <span className="font-heading font-medium text-3xl text-neutral-5 leading-none select-none">
        {step.number}
      </span>
      <h3 className="font-heading font-semibold text-lg text-neutral-12 leading-snug">
        {step.title}
      </h3>
      <p className="font-sans text-sm text-neutral-10 leading-6">{step.body}</p>
    </div>
  );
}
