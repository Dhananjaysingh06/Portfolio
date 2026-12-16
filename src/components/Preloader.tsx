"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 950);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dks-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070e] text-white"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-slate-900/80 shadow-[0_0_50px_rgba(6,182,212,0.22)]"
            >
              <span className="font-display text-2xl font-bold tracking-wider gradient-text-animated">
                DKS
              </span>
              <span className="pointer-events-none absolute -inset-1 rounded-2xl border border-blue-500/20 animate-pulse" />
            </motion.div>

            <div className="w-44 overflow-hidden rounded-full bg-slate-800/80 p-0.5">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="h-1 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.35 }}
              className="font-mono text-xs uppercase tracking-[0.26em] text-slate-400"
            >
              Initializing Neural Space
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
