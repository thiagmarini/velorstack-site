"use client";

import { useRef, useState, useEffect } from "react";
import { Entropy } from "@/components/Entropy";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export default function InteractiveSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const [entropySize, setEntropySize] = useState(500);

  useEffect(() => {
    const update = () => setEntropySize(window.innerWidth < 768 ? 260 : 500);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="interativa"
      className="py-16 px-4 md:py-[120px] md:px-10 border-b border-neutral-4"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col items-center">
        <Reveal>
          <div className="w-full flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">

            {/* Frase lado esquerdo */}
            <div className="w-full md:flex-shrink-0 md:w-[340px] text-center md:text-right">
              <p className="font-heading font-medium text-base md:text-xl text-neutral-12 leading-[1.3] tracking-tight">
                {t.interactive.leftPhrase}
              </p>
            </div>

            {/* Coluna central: Entropy + frase abaixo */}
            <div className="flex flex-col items-center gap-4 flex-shrink-0">
              <Entropy size={entropySize} />
              <p className="text-xs md:text-sm tracking-widest uppercase text-neutral-9 font-mono text-center px-2">
                {t.interactive.caption}
              </p>
            </div>

            {/* Frase lado direito */}
            <div className="w-full md:flex-shrink-0 md:w-[400px] text-center md:text-left">
              <p className="font-heading font-medium text-base md:text-xl text-neutral-12 leading-[1.3] tracking-tight">
                {t.interactive.rightPhrase}<span className="hidden md:inline"><br /></span>{" "}{t.interactive.rightPhrase2}
              </p>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
