"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import { EASE } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

const sectionVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)", scale: 0.97 },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, transition: { duration: 0.6, ease: EASE } },
};

const containerVariants = {
  hidden: { filter: "blur(10px)", scale: 0.97 },
  visible: { filter: "blur(0px)", scale: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, filter: "blur(10px)", scale: 0.97 },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, transition: { duration: 0.4, ease: EASE } },
};

export default function FAQSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section
      id="faq"
      className="py-[120px] px-5 border-b border-neutral-4"
    >
      <div className="max-w-[800px] mx-auto">
        {/* Header */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center gap-4 mb-16"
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
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <path d="M12 17h.01" />
              </svg>
            }
          >
            {t.faq.label}
          </SectionLabel>

          <h2 className="font-heading font-medium text-4xl text-neutral-12 leading-[1.2] tracking-tight">
            {t.faq.title}
          </h2>

          <p className="font-sans text-base text-neutral-10 leading-7 max-w-[560px]">
            {t.faq.description}
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          role="list"
        >
          {t.faq.items.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="border-b border-neutral-4 last:border-b-0"
              role="listitem"
            >
              <button
                id={`faq-trigger-${i}`}
                aria-expanded={openIndex === i}
                aria-controls={`faq-content-${i}`}
                onClick={() => toggle(i)}
                className="w-full flex items-start justify-between gap-4 py-5 text-left group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-9 rounded"
              >
                <span
                  className={`font-heading text-lg leading-snug transition-colors duration-200 ${
                    openIndex === i
                      ? "text-primary-11"
                      : "text-neutral-12 group-hover:text-primary-11"
                  }`}
                >
                  {item.question}
                </span>

                {/* Chevron */}
                <span
                  className={`flex-shrink-0 w-5 h-5 mt-0.5 text-neutral-9 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180 text-primary-11" : ""
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    id={`faq-content-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { duration: 0.28, ease: EASE },
                      opacity: { duration: 0.22 },
                    }}
                    style={{ overflow: "hidden" }}
                  >
                    <p className="font-sans text-sm text-neutral-10 leading-7 pb-5">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA below FAQ */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="text-center mt-12"
        >
          <p className="font-sans text-sm text-neutral-10 mb-4">
            {t.faq.stillQuestions}{" "}
            <a
              href="#contato"
              className="text-primary-11 hover:text-primary-10 transition-colors font-semibold"
            >
              {t.faq.ctaLink}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
