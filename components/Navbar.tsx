"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GlowButton } from "@/components/GlowButton";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("#home");

  useEffect(() => {
    const viewportMid = window.innerHeight * 0.4;

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      let closest: { url: string; dist: number } | null = null;
      for (const item of t.nav.items) {
        const el = document.getElementById(item.url.replace("#", ""));
        if (!el) continue;
        const dist = Math.abs(el.getBoundingClientRect().top - viewportMid);
        if (!closest || dist < closest.dist) closest = { url: item.url, dist };
      }
      if (closest) setActiveTab(closest.url);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [t]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3"
          : "bg-transparent py-5"
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-center md:justify-start relative">

        {/* Logo — left */}
        <a
          href="#home"
          className="group flex-shrink-0 flex items-center gap-1"
          aria-label="VelorStack — Voltar ao início"
        >
          <Image src="/logo.png" alt="VelorStack logo" width={48} height={48} className="flex-shrink-0 w-8 h-8 md:w-12 md:h-12" />
          <span className="font-heading font-medium text-xl md:text-3xl text-neutral-12 tracking-tight group-hover:text-primary-11 transition-colors duration-200">
            <span style={{ color: "#8ae28e" }}>V</span>elor<span style={{ color: "#8ae28e" }}>S</span>tack
          </span>
        </a>

        {/* Nav pill — centered absolutely within the header row */}
        <div className="absolute left-1/2 -translate-x-1/2 hidden md:block pointer-events-none">
          <div className="flex items-center gap-1 bg-neutral-1/5 border border-neutral-4 backdrop-blur-lg py-1 px-1 rounded-xl shadow-lg pointer-events-auto">
            {t.nav.items.map((item) => {
              const isActive = item.url === activeTab;
              return (
                <Link
                  key={item.url}
                  href={item.url}
                  onClick={() => setActiveTab(item.url)}
                  className={cn(
                    "relative cursor-pointer text-sm font-semibold px-5 py-2 rounded-lg transition-colors",
                    "text-neutral-11 hover:text-primary-9",
                    isActive && "bg-neutral-3 text-primary-9"
                  )}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-lamp"
                      className="absolute inset-0 w-full bg-primary-9/5 rounded-lg -z-10"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 rounded-t-full" style={{ background: "#8ae28e" }}>
                        <div className="absolute w-12 h-6 rounded-full blur-md -top-2 -left-2" style={{ background: "rgba(138,226,142,0.20)" }} />
                        <div className="absolute w-8 h-6 rounded-full blur-md -top-1" style={{ background: "rgba(138,226,142,0.20)" }} />
                        <div className="absolute w-4 h-4 rounded-full blur-sm top-0 left-2" style={{ background: "rgba(138,226,142,0.20)" }} />
                      </div>
                    </motion.div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* CTA — right */}
        <div className="ml-auto flex-shrink-0 hidden md:flex">
          <GlowButton text={t.nav.cta} href="#contato" size="lg" />
        </div>

      </div>
    </header>
  );
}
