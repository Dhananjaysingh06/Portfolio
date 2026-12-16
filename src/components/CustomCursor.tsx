"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, [role='button']")) {
        setHoveringInteractive(true);
      } else {
        setHoveringInteractive(false);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] hidden md:block"
    >
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-2xl transition-transform duration-150 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: hoveringInteractive ? 110 : 76,
          height: hoveringInteractive ? 110 : 76,
        }}
      />
      <div
        className="fixed -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/60 transition-all duration-100 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: hoveringInteractive ? 34 : 20,
          height: hoveringInteractive ? 34 : 20,
          backgroundColor: hoveringInteractive
            ? "rgba(6, 182, 212, 0.1)"
            : "transparent",
        }}
      />
    </div>
  );
}
