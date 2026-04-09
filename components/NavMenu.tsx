"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export function NavMenu({ className }: { className?: string }) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("#home");

  useEffect(() => {
    const updateActive = () => {
      const viewportMid = window.innerHeight * 0.4;
      let closest: { url: string; dist: number } | null = null;

      for (const item of t.nav.items) {
        const el = document.getElementById(item.url.replace("#", ""));
        if (!el) continue;
        const dist = Math.abs(el.getBoundingClientRect().top - viewportMid);
        if (!closest || dist < closest.dist) closest = { url: item.url, dist };
      }
      if (closest) setActiveTab(closest.url);
    };

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener("scroll", updateActive);
  }, [t]);

  return (
    <div
      className={cn(
        "fixed bottom-0 left-1/2 -translate-x-1/2 z-50 mb-6 pointer-events-none flex md:hidden",
        className
      )}
    >
      <div className="flex items-center gap-0.5 bg-neutral-1/5 border border-neutral-4 backdrop-blur-lg py-1 px-1 rounded-xl shadow-lg pointer-events-auto">
        {t.nav.items.map((item) => {
          const isActive = item.url === activeTab;
          return (
            <Link
              key={item.url}
              href={item.url}
              onClick={() => setActiveTab(item.url)}
              className={cn(
                "relative cursor-pointer text-xs font-semibold px-2 py-1.5 rounded-lg transition-colors",
                "text-neutral-11 hover:text-primary-9",
                isActive && "bg-neutral-3 text-primary-9"
              )}
            >
              <span>{item.name}</span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-primary-9/5 rounded-lg -z-10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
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
  );
}
