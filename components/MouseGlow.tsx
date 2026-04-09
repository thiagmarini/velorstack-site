"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MouseGlow() {
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);

  const x = useSpring(rawX, { stiffness: 80, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 80, damping: 20, mass: 0.5 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    const onLeave = () => {
      rawX.set(-600);
      rawY.set(-600);
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[9999]"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        top: 0,
        left: 0,
        width: 300,
        height: 300,
        background:
          "radial-gradient(circle, rgba(111,207,116,0.28) 0%, rgba(111,207,116,0.12) 40%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(24px)",
        willChange: "transform",
      }}
    />
  );
}
