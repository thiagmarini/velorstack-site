"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import Button from "@/components/Button";
import { TerminalCard } from "@/components/TerminalCard";
import { useCountUp } from "@/hooks/useCountUp";
import { STATS, EASE } from "@/lib/constants";
import Reveal, { RevealGroup, RevealItem } from "@/components/Reveal";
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


function StatCounter({ stat, label }: { stat: (typeof STATS)[number]; label: string }) {
  const { ref, display } = useCountUp({
    end: stat.value,
    duration: 2200,
    suffix: stat.suffix,
    prefix: stat.prefix,
    decimals: stat.decimals,
  });

  return (
    <div className="flex flex-col items-center text-center gap-2 px-5 py-3">
      <span
        ref={ref as React.RefObject<HTMLSpanElement>}
        className="font-heading font-medium text-[40px] md:text-[56px] leading-none text-neutral-12"
        aria-label={`${stat.prefix}${stat.value}${stat.suffix}`}
      >
        {display}
      </span>
      <span className="font-sans text-sm text-neutral-10">{label}</span>
      <div className="w-12 h-[2px] bg-primary-9 mt-1" aria-hidden="true" />
    </div>
  );
}

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="sobre"
      className="py-20 px-6 lg:py-[160px] lg:px-10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

          {/* Left — text */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-6"
          >
            <SectionLabel
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="8" />
                </svg>
              }
            >
              {t.about.label}
            </SectionLabel>

            <h2 className="font-heading font-medium text-[42px] text-neutral-12 leading-[1.2] tracking-tight">
              {t.about.title}
            </h2>

            <p className="font-sans text-base text-neutral-10 leading-7">
              {t.about.p1}
            </p>

            <p className="font-sans text-base text-neutral-10 leading-7">
              {t.about.p2}
            </p>

            <div className="pt-2">
              <Button variant="secondary" as="a" href="#contato">
                {t.about.button}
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
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Button>
            </div>
          </motion.div>

          {/* Right — Terminal cards: 2 square + 1 wide */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-4"
          >
            {/* Row 1: two square cards */}
            <div className="grid grid-cols-2 gap-4">
              <TerminalCard
                title="diagnose.sh"
                lines={[...t.about.terminal.diagnose]}
                className="min-h-[280px]"
              />
              <TerminalCard
                title="deploy.sh"
                lines={[...t.about.terminal.deploy]}
                className="min-h-[280px]"
              />
            </div>

            {/* Row 2: one wide card */}
            <TerminalCard
              title="integrate.sh"
              lines={[...t.about.terminal.integrate]}
              className="min-h-[220px]"
            />
          </motion.div>

        </div>
      </div>

      {/* Stats bar */}
      <Reveal delay={0.2}>
        <div className="max-w-7xl mx-auto mt-24 lg:mt-40">
          <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-10 lg:gap-16">

            {/* Texto esquerdo */}
            <div className="flex flex-col justify-center gap-3 lg:max-w-[260px] flex-shrink-0 text-center lg:text-left">
              <h3 className="font-heading font-medium text-2xl text-neutral-12 leading-tight">
                {t.about.statsTitle}
              </h3>
              <p className="font-sans text-sm text-neutral-10 leading-6">
                {t.about.statsSubtitle}
              </p>
            </div>

            {/* Divisor vertical */}
            <div className="hidden lg:block w-px bg-neutral-4 flex-shrink-0" />

            {/* Números */}
            <div
              className="md:flex md:flex-row md:w-auto grid grid-cols-1 md:grid-cols-2 gap-0 md:ml-auto w-full"
              role="list"
              aria-label={t.about.statsTitle}
            >
              {STATS.map((stat, i) => (
                <div
                  key={i}
                  role="listitem"
                  className="flex-1"
                >
                  <StatCounter stat={stat} label={t.about.statsLabels[i] ?? stat.label} />
                </div>
              ))}
            </div>

          </div>
        </div>
      </Reveal>
    </section>
  );
}
