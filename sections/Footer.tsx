"use client";

import React from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.054.52 4.032 1.516 5.816L.057 23.25a.75.75 0 0 0 .918.918l5.434-1.459A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.717-.527-5.26-1.439l-.378-.224-3.927 1.055 1.054-3.927-.224-.378A9.97 9.97 0 0 1 2 12c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      className="border-t border-neutral-4"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto py-12 px-6 lg:py-16 lg:px-10">
        {/* Main columns */}
        <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand column */}
          <div className="flex flex-col gap-5">
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-1.5 group w-fit"
              aria-label="VelorStack — Início"
            >
              <Image src="/logo.png" alt="VelorStack logo" width={38} height={38} className="flex-shrink-0" />
              <span className="font-heading font-medium text-xl text-neutral-12 tracking-tight">
                VelorStack
              </span>
            </a>

            <p className="font-sans text-sm text-neutral-10 leading-6 max-w-[260px]">
              {t.footer.tagline}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3" aria-label="Redes sociais">
              {[
                { Icon: WhatsAppIcon, label: "WhatsApp", href: "https://wa.me/message/ZWRYSSGHYCQSB1", target: "_blank" },
                { Icon: InstagramIcon, label: "Instagram", href: "https://www.instagram.com/velorstack.sh/", target: "_blank" },
                { Icon: LinkedInIcon, label: "LinkedIn", href: "#", target: undefined },
              ].map(({ Icon, label, href, target }) => (
                <a
                  key={label}
                  href={href}
                  target={target}
                  rel={target === "_blank" ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-neutral-3 border border-neutral-6 flex items-center justify-center text-neutral-10 hover:bg-neutral-4 hover:border-primary-7 hover:text-primary-11 transition-all duration-200"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <nav aria-label="Links do footer">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-neutral-9 mb-5">
              {t.footer.exploreLabel}
            </p>
            <ul className="flex flex-col gap-3">
              {t.footer.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-neutral-10 hover:text-neutral-12 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact column */}
          <address className="not-italic">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-neutral-9 mb-5">
              {t.footer.contactLabel}
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:velorstack@gmail.com"
                className="font-sans text-sm text-neutral-10 hover:text-neutral-12 transition-colors duration-200 flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                velorstack@gmail.com
              </a>

              <a
                href="https://wa.me/5541984437784"
                className="font-sans text-sm text-neutral-10 hover:text-neutral-12 transition-colors duration-200 flex items-center gap-2"
                aria-label="WhatsApp"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +55 (41) 98443-7784
              </a>

              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-primary-9 animate-pulse" aria-hidden="true" />
                <span className="font-sans text-xs text-neutral-9">
                  {t.footer.available}
                </span>
              </div>
            </div>
          </address>
        </div>
        </Reveal>

        {/* Bottom bar */}
        <Reveal delay={0.1}>
        <div className="border-t border-neutral-4 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-neutral-9 text-left">
            {t.footer.copyright}
          </p>
          <p className="font-sans text-xs text-neutral-9">
            {t.footer.madeWith}
          </p>
        </div>
        </Reveal>
      </div>
    </footer>
  );
}
