"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { EASE } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

type BudgetRange = "" | "<10k" | "10k-30k" | "30k-60k" | "60k-100k" | "100k+";

interface FormState {
  name: string;
  whatsapp: string;
  company: string;
  service: string;
  budget: BudgetRange;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)", scale: 0.97 },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, transition: { duration: 0.6, ease: EASE } },
};

const inputClass =
  "w-full min-h-[44px] px-4 py-2.5 bg-neutral-1 border border-neutral-6 rounded-lg font-sans text-sm text-neutral-12 placeholder:text-neutral-8 focus:border-primary-7 focus:outline-none focus:ring-1 focus:ring-primary-7 transition-colors";

export default function ContactSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          document.documentElement.classList.add("theme-light");
        } else if (!entry.isIntersecting) {
          if (entry.boundingClientRect.top > 0) {
            // Saiu pelo baixo — usuário voltou para cima
            document.documentElement.classList.remove("theme-light");
          }
        }
      },
      { threshold: [0, 0.15] }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("theme-light");
    };
  }, []);

  const [form, setForm] = useState<FormState>({
    name: "",
    whatsapp: "",
    company: "",
    service: "",
    budget: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.budget) {
      setError(t.contact.form.errorBudget);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Erro ao enviar.");
      setSubmitted(true);
    } catch {
      setError(t.contact.form.errorSubmit);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contato"
      className="py-16 px-4 lg:py-[120px] lg:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div
          className="contact-card rounded-2xl border overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #0a1a10 0%, #0d0d0d 100%)",
            borderColor: "rgba(46, 125, 50, 0.3)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 px-6 py-8 lg:px-12 lg:py-14">
            {/* Left panel */}
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="col-span-1 lg:col-span-2 flex flex-col gap-6"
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
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                }
              >
                {t.contact.label}
              </SectionLabel>

              <h2 className="font-heading font-medium text-2xl lg:text-[38px] text-neutral-12 leading-[1.2] tracking-tight">
                {t.contact.title}
              </h2>

              <p className="font-sans text-sm text-neutral-10 leading-6">
                {t.contact.subtitle}
              </p>

              {/* Trust signals */}
              <Reveal delay={0.15}>
              <div className="flex flex-col gap-3 mt-2">
                {t.contact.trust.map((item, i) => {
                  const icons = [
                    <path key="0" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
                    <path key="1" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
                    <polyline key="2" points="20 6 9 17 4 12" />,
                  ];
                  return (
                    <div key={i} className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#8ae28e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {icons[i]}
                      </svg>
                      <span className="font-sans text-xs text-neutral-10">
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>
              </Reveal>
            </motion.div>

            {/* Right panel — form */}
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="col-span-1 lg:col-span-3"
            >
              <div className="bg-neutral-2 rounded-xl p-6">
                {submitted ? (
                  <SuccessState />
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    noValidate
                  >
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="name"
                        className="font-sans text-xs font-semibold text-neutral-10"
                      >
                        {t.contact.form.nameLabel} <span className="text-primary-11" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder={t.contact.form.namePlaceholder}
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                        autoComplete="name"
                      />
                    </div>

                    {/* WhatsApp */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="whatsapp"
                        className="font-sans text-xs font-semibold text-neutral-10"
                      >
                        {t.contact.form.whatsappLabel} <span className="text-primary-11" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        placeholder={t.contact.form.whatsappPlaceholder}
                        value={form.whatsapp}
                        onChange={handleChange}
                        className={inputClass}
                        autoComplete="tel"
                      />
                    </div>

                    {/* Company */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="company"
                        className="font-sans text-xs font-semibold text-neutral-10"
                      >
                        {t.contact.form.companyLabel} <span className="text-primary-11" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        required
                        placeholder={t.contact.form.companyPlaceholder}
                        value={form.company}
                        onChange={handleChange}
                        className={inputClass}
                        autoComplete="organization"
                      />
                    </div>

                    {/* Service */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="service"
                        className="font-sans text-xs font-semibold text-neutral-10"
                      >
                        {t.contact.form.serviceLabel} <span className="text-primary-11" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="" disabled>
                          {t.contact.form.servicePlaceholder}
                        </option>
                        {t.contact.form.services.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget pills */}
                    <fieldset className="flex flex-col gap-2">
                      <legend className="font-sans text-xs font-semibold text-neutral-10 mb-1">
                        {t.contact.form.budgetLabel} <span className="text-primary-11" aria-hidden="true">*</span>
                      </legend>
                      <div className="flex flex-wrap gap-2" role="group">
                        {t.contact.form.budgets.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                budget: opt.value as BudgetRange,
                              }))
                            }
                            className={`px-4 py-1.5 rounded-full border font-sans text-xs font-semibold transition-all duration-200 ${
                              form.budget === opt.value
                                ? "bg-primary-9 border-primary-9 text-neutral-1"
                                : "bg-neutral-1 border-neutral-6 text-neutral-11 hover:border-neutral-7 hover:bg-neutral-3"
                            }`}
                            aria-pressed={form.budget === opt.value}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    {/* Error message */}
                    {error && (
                      <p className="font-sans text-xs text-red-400 text-center">{error}</p>
                    )}

                    {/* Submit */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full relative rounded-lg p-[1.5px] group disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{
                          background:
                            "conic-gradient(from var(--button-gradient-angle, 135deg), #8ae28e, #6fcf74, #4caf50, #8ae28e)",
                          animation: "button-gradient-rotate 3s linear infinite",
                        }}
                      >
                        <span className="w-full flex items-center justify-center gap-2 rounded-[6px] bg-neutral-2 px-5 py-3 font-sans font-semibold text-sm text-neutral-12 hover:bg-neutral-3 transition-colors cursor-pointer">
                          {loading ? t.contact.form.sending : t.contact.form.submitBtn}
                          {!loading && (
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
                          )}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SuccessState() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="flex flex-col items-center justify-center text-center gap-5 py-12 px-6"
    >
      {/* Animated check */}
      <div className="w-16 h-16 rounded-full bg-primary-9/10 border border-primary-9/30 flex items-center justify-center">
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#8ae28e"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          aria-hidden="true"
        >
          <motion.polyline
            points="20 6 9 17 4 12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          />
        </motion.svg>
      </div>
      <div>
        <h3 className="font-heading font-medium text-xl text-neutral-12 mb-2">
          {t.contact.success.title}
        </h3>
        <p className="font-sans text-sm text-neutral-10 leading-6 max-w-[280px] mx-auto">
          {t.contact.success.message}
        </p>
      </div>
      <div className="flex items-center gap-2 bg-primary-9/10 border border-primary-9/20 rounded-full px-4 py-2">
        <div className="w-2 h-2 rounded-full bg-primary-9 animate-pulse" />
        <span className="font-sans text-xs text-primary-11 font-semibold">
          {t.contact.success.badge}
        </span>
      </div>
    </motion.div>
  );
}
