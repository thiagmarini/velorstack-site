"use client";

import { useEffect, useRef, useState } from "react";

interface TerminalLine {
  text: string;
  type: "command" | "output" | "success" | "muted";
  delay?: number;
}

interface TerminalCardProps {
  title: string;
  lines: TerminalLine[];
  className?: string;
}

const CHAR_SPEED = 28;   // ms per character
const PAUSE_AFTER = 2000; // ms to wait after all lines are done before restarting

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

function useTypewriterLoop(lines: TerminalLine[], active: boolean) {
  const [visibleLines, setVisibleLines] = useState<{ text: string; type: TerminalLine["type"] }[]>([]);
  const [cursor, setCursor] = useState(true);
  const cancelledRef = useRef(false);
  const linesRef = useRef(lines);
  linesRef.current = lines;

  useEffect(() => {
    if (!active) return;
    cancelledRef.current = false;

    const cursorInterval = setInterval(() => setCursor((v) => !v), 500);

    const run = async () => {
      while (!cancelledRef.current) {
        const result: { text: string; type: TerminalLine["type"] }[] = [];

        for (const line of linesRef.current) {
          if (cancelledRef.current) break;
          if (line.delay) await sleep(line.delay);

          result.push({ text: "", type: line.type });
          const idx = result.length - 1;

          for (let c = 0; c <= line.text.length; c++) {
            if (cancelledRef.current) break;
            result[idx] = { text: line.text.slice(0, c), type: line.type };
            setVisibleLines([...result]);
            await sleep(CHAR_SPEED);
          }
        }

        if (!cancelledRef.current) await sleep(PAUSE_AFTER);
        if (!cancelledRef.current) setVisibleLines([]);
      }
    };

    run();

    return () => {
      cancelledRef.current = true;
      clearInterval(cursorInterval);
    };
  }, [active]);

  return { visibleLines, cursor };
}

export function TerminalCard({ title, lines, className = "" }: TerminalCardProps) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { visibleLines, cursor } = useTypewriterLoop(lines, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const lineColor = (type: TerminalLine["type"]) => {
    switch (type) {
      case "command": return "#8ae28e";
      case "success": return "#8ae28e";
      case "output":  return "#a3a3a3";
      case "muted":   return "#525252";
    }
  };

  return (
    <div
      ref={ref}
      className={`rounded-xl border border-neutral-5 bg-neutral-2 overflow-hidden flex flex-col ${className}`}
    >
      {/* Terminal chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-4 bg-neutral-3 flex-shrink-0">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-2 font-mono text-xs text-neutral-8">{title}</span>
      </div>

      {/* Terminal body */}
      <div className="flex-1 p-4 font-mono text-xs leading-6 overflow-hidden">
        {visibleLines.map((line, i) => (
          <div key={i} style={{ color: lineColor(line.type) }}>
            {line.type === "command" && (
              <span style={{ color: "#8ae28e" }}>{"$ "}</span>
            )}
            {line.text}
            {i === visibleLines.length - 1 && (
              <span
                style={{
                  display: "inline-block",
                  width: "7px",
                  height: "13px",
                  backgroundColor: "#8ae28e",
                  marginLeft: "2px",
                  verticalAlign: "text-bottom",
                  opacity: cursor ? 1 : 0,
                }}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
