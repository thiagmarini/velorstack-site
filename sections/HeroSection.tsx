"use client";

import React from "react";
import { motion } from "framer-motion";
import { FlowButton } from "@/components/FlowButton";
import { GlowButton } from "@/components/GlowButton";
import { CLIENT_LOGOS, EASE } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

// Word-by-word fade-up with blur for the H1
const wordVariants = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.8 + i * 0.07,
      duration: 0.5,
      ease: EASE,
    },
  }),
};

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: EASE },
  },
});

export default function HeroSection() {
  const { t } = useLanguage();
  const words = t.hero.headline.split(" ");

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >

      {/* Main hero content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto px-10 pt-32 pb-16">
        {/* FlowButton — above headline */}
        <motion.div
          variants={fadeUp(0.3)}
          initial="hidden"
          animate="visible"
          className="mb-8 hidden md:block"
        >
          <FlowButton text={t.hero.badge} />
        </motion.div>

        {/* H1 — word-by-word animation */}
        <h1 className="font-heading font-medium text-4xl md:text-6xl text-neutral-12 leading-[1.15] tracking-tight mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp(1.2)}
          initial="hidden"
          animate="visible"
          className="max-w-[760px] mx-auto font-sans text-base md:text-lg text-neutral-10 leading-7 mb-8"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp(1.5)}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row items-center gap-4 mb-16 w-full md:w-auto"
        >
          <GlowButton text={t.hero.ctaPrimary} href="#contato" size="lg" />
          <GlowButton text={t.hero.ctaSecondary} href="#cases" variant="dark" size="lg" arrowDir="down" />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={fadeUp(2.0)}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-2"
          aria-label={t.hero.scroll}
        >
          <div
            className="w-[26px] h-[40px] rounded-full border-2 border-neutral-6 flex items-start justify-center pt-2"
            aria-hidden="true"
          >
            <div className="w-[4px] h-[6px] rounded-full bg-primary-9 scroll-dot" />
          </div>
          <span className="font-sans text-xs text-neutral-8 tracking-widest uppercase">
            {t.hero.scroll}
          </span>
        </motion.div>
      </div>

      {/* Trust bar */}
      <TrustBar />
    </section>
  );
}

// Unique SVG icon per company
const COMPANY_ICONS: Record<string, React.ReactNode> = {
  "LogiTech Solutions": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  ),
  "FinControl": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  "Startup Hub": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
    </svg>
  ),
  "ShopMax": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  "OpsFlow": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  "TechBrasil": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  "AgendaFácil": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  "CloudBR": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
    </svg>
  ),
  "FocaAI": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <path d="M12 2a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4z"/><path d="M6.5 9.5C4 11 2 13.5 2 17c0 2.5 1.5 4 3 4s3-1 3-3"/><path d="M17.5 9.5C20 11 22 13.5 22 17c0 2.5-1.5 4-3 4s-3-1-3-3"/><path d="M9 18c0 2 1 3 3 3s3-1 3-3"/>
    </svg>
  ),
};

function TrustBar() {
  const { t } = useLanguage();
  // Triple the array so the ticker never runs out of items
  const tripled = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div
      className="relative z-10 w-full py-8"
      aria-label="Empresas parceiras"
    >
      <p className="font-sans text-sm text-neutral-9 uppercase tracking-widest text-center mb-8">
        {t.hero.trustBar}
      </p>

      {/* Centered ticker */}
      <div className="relative mx-auto overflow-hidden" style={{ maxWidth: 1100 }}>

        <div
          className="ticker-track flex items-center gap-10"
          style={{ animationDuration: "9s" }}
        >
          {tripled.map((logo, i) => (
            <LogoPlaceholder key={i} name={logo} />
          ))}
        </div>
      </div>
    </div>
  );
}

function LogoPlaceholder({ name }: { name: string }) {
  const icon = COMPANY_ICONS[name] ?? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 flex-shrink-0">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
    </svg>
  );

  return (
    <div
      className="flex-shrink-0 flex items-center gap-2.5 text-neutral-7 opacity-70 hover:opacity-100 hover:text-neutral-10 transition-all duration-300"
      style={{ minWidth: "fit-content" }}
      aria-label={name}
    >
      {icon}
      <span className="font-heading font-semibold text-lg whitespace-nowrap tracking-wide">
        {name}
      </span>
    </div>
  );
}
