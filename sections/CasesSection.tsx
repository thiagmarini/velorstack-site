"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "@/lib/constants";
import Reveal, { RevealGroup, RevealItem } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";

interface CaseItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: readonly string[];
}

interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
}

function ArrowIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: dir === "left" ? "rotate(180deg)" : "none" }}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const GRADIENT_COLORS: Record<number, string> = {
  1: "linear-gradient(135deg, rgba(16,85,60,0.6) 0%, rgba(26,26,26,1) 80%)",
  2: "linear-gradient(135deg, rgba(30,50,100,0.5) 0%, rgba(26,26,26,1) 80%)",
  3: "linear-gradient(135deg, rgba(80,30,100,0.5) 0%, rgba(26,26,26,1) 80%)",
  4: "linear-gradient(135deg, rgba(100,30,120,0.5) 0%, rgba(26,26,26,1) 80%)",
  5: "linear-gradient(135deg, rgba(20,80,100,0.5) 0%, rgba(26,26,26,1) 80%)",
};

const CASE_IMAGES = [
  "/cases/crm-dashboard.png",
  "/cases/saas.png",
  "/cases/automacoes.png",
  "/cases/agentes.png",
  "/cases/web.png",
];

const iconProps = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "rgba(111,207,116,0.8)", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, xmlns: "http://www.w3.org/2000/svg", "aria-hidden": true as const };

const CASE_ICONS = [
  // CRM — bar chart
  <svg key="crm" {...iconProps}><path d="M3 3v18h18" /><path d="M7 16l4-8 4 4 4-6" /></svg>,
  // SaaS — layers
  <svg key="saas" {...iconProps}><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></svg>,
  // Automações — cog/gear
  <svg key="auto" {...iconProps}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>,
  // Agentes IA — brain/bot
  <svg key="ia" {...iconProps}><path d="M12 8V4H8" /><rect x="4" y="8" width="16" height="12" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" /></svg>,
  // Páginas — monitor/globe
  <svg key="pages" {...iconProps}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" /></svg>,
];

export default function CasesSection() {
  const { t } = useLanguage();
  const cases = t.cases.cases as readonly CaseItem[];
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + cases.length) % cases.length);
  const next = () => setActive((i) => (i + 1) % cases.length);

  const current = cases[active];

  return (
    <section
      id="cases"
      className="border-b border-neutral-4 py-20 px-6 lg:py-[120px] lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Cases header */}
        <Reveal>
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-heading font-medium text-3xl text-neutral-12">
              {t.cases.title}
            </h2>
          </div>
        </Reveal>

        {/* Carousel */}
        <Reveal delay={0.15}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-6">
          {/* Left panel — case info (40%) */}
          <div className="col-span-1 lg:col-span-2 flex flex-col justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="flex flex-col gap-5"
              >
                <div>
                  <p className="font-sans text-sm font-semibold text-primary-11 mb-2">
                    {current.subtitle}
                  </p>
                  <h3 className="font-heading font-medium text-[28px] text-neutral-12 leading-tight">
                    {current.title}
                  </h3>
                </div>

                <p className="font-sans text-sm text-neutral-10 leading-6">
                  {current.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-neutral-2 border border-neutral-6 rounded-full px-4 py-1.5 font-sans text-xs font-semibold text-neutral-12"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 font-sans text-sm text-neutral-10 hover:text-primary-11 transition-colors group w-fit"
                >
                  {t.cases.viewCase}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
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
            </AnimatePresence>

            {/* Pagination controls */}
            <div className="flex items-center gap-4 mt-auto">
              <span className="font-heading text-sm text-neutral-9" aria-live="polite">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(cases.length).padStart(2, "0")}
              </span>
              <button
                onClick={prev}
                className="w-9 h-9 rounded-full border border-neutral-6 flex items-center justify-center text-neutral-10 hover:bg-neutral-3 hover:text-neutral-12 hover:border-neutral-7 transition-all"
                aria-label="Case anterior"
              >
                <ArrowIcon dir="left" />
              </button>
              <button
                onClick={next}
                className="w-9 h-9 rounded-full border border-neutral-6 flex items-center justify-center text-neutral-10 hover:bg-neutral-3 hover:text-neutral-12 hover:border-neutral-7 transition-all"
                aria-label="Próximo case"
              >
                <ArrowIcon dir="right" />
              </button>
            </div>
          </div>

          {/* Right panel — thumbnail (60%) */}
          <div className="col-span-1 lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="relative rounded-xl overflow-hidden aspect-[16/10] group cursor-pointer"
                style={{ background: GRADIENT_COLORS[current.id] }}
              >
                <Image
                  src={CASE_IMAGES[active]}
                  alt={current.title}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority={active === 0}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-neutral-1/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href="#contato"
                    className="flex items-center gap-2 bg-primary-9 text-neutral-1 font-sans font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-primary-10 transition-colors"
                  >
                    {t.cases.viewCaseArrow}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        </Reveal>

        {/* Progress bar */}
        <Reveal delay={0.2}>
          <div
            className="h-[2px] bg-neutral-4 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={active + 1}
            aria-valuemin={1}
            aria-valuemax={cases.length}
          >
            <div
              className="h-full bg-primary-9 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${((active + 1) / cases.length) * 100}%` }}
            />
          </div>
        </Reveal>
      </div>

      {/* Testimonials */}
      <TestimonialsSection />
    </section>
  );
}

function TestimonialsSection() {
  const { t } = useLanguage();
  const testimonials = t.cases.testimonials as readonly TestimonialItem[];

  const trackRef1 = useRef<HTMLDivElement>(null);
  const trackRef2 = useRef<HTMLDivElement>(null);
  const translateX1 = useRef(0);
  const translateX2 = useRef(0);
  const scrollVelocity = useRef(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const baseSpeed = 0.8;
    const scrollMultiplier = 0.25;
    let rafId: number;

    const handleScroll = () => {
      const dy = window.scrollY - lastScrollY.current;
      lastScrollY.current = window.scrollY;
      scrollVelocity.current += dy * scrollMultiplier;
    };

    const animate = () => {
      scrollVelocity.current *= 0.88;
      const speed = baseSpeed + Math.abs(scrollVelocity.current);

      // Row 1 moves left
      translateX1.current -= speed;
      if (trackRef1.current) {
        const halfW = trackRef1.current.scrollWidth / 2;
        if (Math.abs(translateX1.current) >= halfW) translateX1.current = 0;
        trackRef1.current.style.transform = `translateX(${translateX1.current}px)`;
      }

      // Row 2 moves right
      translateX2.current += speed;
      if (trackRef2.current) {
        const halfW = trackRef2.current.scrollWidth / 2;
        if (translateX2.current >= 0) translateX2.current = -halfW;
        trackRef2.current.style.transform = `translateX(${translateX2.current}px)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const row1 = useMemo(() => [...testimonials, ...testimonials], [testimonials]);
  const row2 = useMemo(() => {
    const reversed = [...testimonials].reverse();
    return [...reversed, ...reversed];
  }, [testimonials]);

  return (
    <div className="mt-28">
      <div className="max-w-7xl mx-auto px-0">
        <Reveal>
          <div className="text-center mb-10">
            <p className="font-sans text-xs text-neutral-9 uppercase tracking-widest mb-3">
              {t.cases.testimonialsLabel}
            </p>
            <h2 className="font-heading font-medium text-3xl text-neutral-12">
              {t.cases.testimonialsTitle}
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Row 1 — moves left */}
      <div className="-mx-6 lg:-mx-10 relative overflow-hidden" aria-label="Depoimentos de clientes">
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none hidden md:block"
          style={{ background: "linear-gradient(to right, var(--color-neutral-1) 10%, transparent 100%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none hidden md:block"
          style={{ background: "linear-gradient(to left, var(--color-neutral-1) 10%, transparent 100%)" }}
          aria-hidden="true"
        />
        <div
          ref={trackRef1}
          className="flex items-stretch gap-4 py-2 will-change-transform"
        >
          {row1.map((testimonial, i) => (
            <TestimonialCard key={`r1-${i}`} testimonial={testimonial} />
          ))}
        </div>
      </div>

      {/* Row 2 — moves right (reversed order) */}
      <div className="-mx-6 lg:-mx-10 relative overflow-hidden mt-4" aria-label="Mais depoimentos">
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none hidden md:block"
          style={{ background: "linear-gradient(to right, var(--color-neutral-1) 10%, transparent 100%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none hidden md:block"
          style={{ background: "linear-gradient(to left, var(--color-neutral-1) 10%, transparent 100%)" }}
          aria-hidden="true"
        />
        <div
          ref={trackRef2}
          className="flex items-stretch gap-4 py-2 will-change-transform"
        >
          {row2.map((testimonial, i) => (
            <TestimonialCard key={`r2-${i}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: TestimonialItem }) {
  return (
    <article className="bg-neutral-3 border border-neutral-4 rounded-xl p-6 min-w-[300px] max-w-[320px] flex flex-col gap-4 flex-shrink-0">
      {/* Stars */}
      <div className="flex gap-1" aria-label="5 estrelas">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="#8ae28e"
            stroke="none"
            aria-hidden="true"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote>
        <p className="font-sans text-sm text-neutral-11 italic leading-6">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Author */}
      <footer className="flex items-center gap-3 mt-auto">
        <div
          className="w-8 h-8 rounded-full bg-neutral-5 flex-shrink-0 flex items-center justify-center text-neutral-9 font-heading font-semibold text-xs"
          aria-hidden="true"
        >
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <p className="font-sans text-xs font-semibold text-neutral-12">
            {testimonial.author}
          </p>
          <p className="font-sans text-xs text-neutral-9">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </footer>
    </article>
  );
}
