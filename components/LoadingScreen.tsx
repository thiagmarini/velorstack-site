"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = [
  "Tecnologia",
  "Alavancagem",
  "Estrutura",
  "Engenheiros",
  "Desenvolvedores",
  "VelorStack",
];

const WORD_INTERVAL = 348;
const COUNTER_DURATION = 1830;
const COMPLETE_DELAY = 1000;
const TICK_MS = 16;

const EXIT_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  const doneRef = useRef(false);
  onCompleteRef.current = onComplete;

  // Word cycling
  useEffect(() => {
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      if (idx >= WORDS.length - 1) {
        setWordIndex(WORDS.length - 1);
        clearInterval(timer);
      } else {
        setWordIndex(idx);
      }
    }, WORD_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  // Counter via setInterval (more reliable than rAF in all contexts)
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / COUNTER_DURATION) * 100, 100);
      setProgress(pct);

      if (pct >= 100 && !doneRef.current) {
        doneRef.current = true;
        clearInterval(timer);
        setTimeout(() => {
          onCompleteRef.current();
        }, COMPLETE_DELAY);
      }
    }, TICK_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: "#0a0a0a" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EXIT_EASE }}
    >
      {/* Rotating words — center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={wordIndex}
            className="text-4xl md:text-6xl lg:text-7xl italic"
            style={{
              color: wordIndex === WORDS.length - 1 ? "#8ae28e" : "rgba(245, 245, 245, 0.8)",
              fontFamily: "var(--font-display), 'Instrument Serif', serif",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EXIT_EASE }}
          >
            {WORDS[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Counter — bottom-right */}
      <motion.div
        className="absolute bottom-8 right-8 md:bottom-12 md:right-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <span
          className="text-3xl md:text-4xl lg:text-5xl tabular-nums"
          style={{
            color: "#f5f5f5",
            fontFamily: "var(--font-display), 'Instrument Serif', serif",
          }}
        >
          {Math.round(progress).toString().padStart(3, "0")}
        </span>
      </motion.div>

      {/* Progress bar — bottom edge */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: "3px", backgroundColor: "rgba(31, 31, 31, 0.5)" }}
      >
        <motion.div
          className="h-full origin-left"
          style={{
            background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
            boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress / 100 }}
          transition={{ duration: 0.1, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
