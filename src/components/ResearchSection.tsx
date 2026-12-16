"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  BookOpen,
  Dna,
  FileText,
  Info,
  Microscope,
  X,
} from "lucide-react";
import { RESEARCH_DATA, type ResearchMetric } from "@/data/research";
import { SectionHeading } from "./SectionHeading";
import { ProteinStructureCanvas } from "./three/ProteinStructureCanvas";

function AnimatedMetricCard({
  metric,
  index,
}: {
  metric: ResearchMetric;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayValue(metric.value * eased);
      if (elapsed < 1) {
        raf = window.requestAnimationFrame(step);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, metric.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="glass-panel rounded-2xl border border-cyan-500/25 p-5"
    >
      <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
        Reported in Paper
      </p>
      <p className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
        {displayValue.toFixed(metric.decimals)}
        <span className="text-cyan-500">{metric.suffix}</span>
      </p>
      <p className="mt-1 font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
        {metric.label}
      </p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {metric.detail}
      </p>
    </motion.div>
  );
}

export function ResearchSection() {
  const [paperModalOpen, setPaperModalOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPaperModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="research" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Scientific Inquiry"
          title="Research &"
          highlight="Computational Biology"
          subtitle="Exploring graph-based deep learning architectures for structural bioinformatics and molecular representation learning."
        />

        <div className="glass-panel overflow-hidden rounded-3xl border border-cyan-500/25 p-6 sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Research Paper Details */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/35 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-700 dark:text-blue-300">
                  <BookOpen className="h-3.5 w-3.5" />
                  {RESEARCH_DATA.format}
                </span>
                <span className="rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                  Role: {RESEARCH_DATA.role}
                </span>
                <span className="rounded-full border border-violet-500/35 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-700 dark:text-violet-300">
                  Year: {RESEARCH_DATA.year}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-slate-900 dark:text-white sm:text-3xl">
                {RESEARCH_DATA.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {RESEARCH_DATA.description}
              </p>

              {/* Research Areas */}
              <div className="mt-6">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Research Areas
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {RESEARCH_DATA.researchAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-xl border border-slate-200/80 bg-slate-100/80 px-3 py-1 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reported Metrics */}
              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {RESEARCH_DATA.reportedMetrics.map((metric, index) => (
                  <AnimatedMetricCard
                    key={metric.id}
                    metric={metric}
                    index={index}
                  />
                ))}
              </div>

              {/* Transparency Note */}
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-slate-200/70 bg-slate-100/70 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                <span>{RESEARCH_DATA.statusNote}</span>
              </div>

              {/* View Research Paper CTA */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPaperModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110"
                >
                  <FileText className="h-4 w-4" />
                  View Research Paper
                </button>
              </div>
            </div>

            {/* Right Decorative 3D Protein Visualization */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-cyan-500/20 bg-slate-950/5 p-4 dark:bg-slate-950/60">
                <div className="mb-2 flex items-center justify-between border-b border-slate-200/60 pb-2.5 dark:border-slate-800">
                  <div className="flex items-center gap-2 font-mono text-xs text-cyan-600 dark:text-cyan-300">
                    <Dna className="h-4 w-4" />
                    protein_graph_visual.3d
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Illustrative Model
                  </span>
                </div>

                <ProteinStructureCanvas />

                <p className="mt-2 border-t border-slate-200/60 pt-2.5 text-center font-mono text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  Decorative &amp; educational 3D protein backbone visualization—not an
                  actual prediction generated by my model.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Research Paper Preview Modal */}
      <AnimatePresence>
        {paperModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
            onClick={() => setPaperModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="research-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-3xl rounded-3xl border border-cyan-500/30 bg-white p-6 shadow-2xl dark:bg-[#080d1c] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPaperModalOpen(false)}
                aria-label="Close research paper preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 hover:border-cyan-400 hover:text-cyan-400 dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                <Microscope className="h-4 w-4" />
                Research Manuscript Preview
              </div>
              <h3
                id="research-modal-title"
                className="mt-2 pr-10 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
              >
                {RESEARCH_DATA.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                {RESEARCH_DATA.role} · {RESEARCH_DATA.year} · {RESEARCH_DATA.format}
              </p>

              {RESEARCH_DATA.paperAvailable ? (
                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800">
                  <iframe
                    src={RESEARCH_DATA.paperPdfPath}
                    title={RESEARCH_DATA.title}
                    className="h-[60vh] w-full bg-white"
                  />
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-cyan-500/35 bg-slate-100/70 p-6 dark:bg-slate-900/60">
                  <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Manuscript PDF Upload Slot Ready
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    The IEEE-format manuscript file has not been bundled into{" "}
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      public{RESEARCH_DATA.paperPdfPath}
                    </code>{" "}
                    yet. Once uploaded, set{" "}
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      paperAvailable: true
                    </code>{" "}
                    in{" "}
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      src/data/research.ts
                    </code>{" "}
                    to render the interactive PDF viewer here.
                  </p>
                  <div className="mt-4 rounded-xl border border-slate-200/70 bg-white/80 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <strong className="text-slate-800 dark:text-slate-200">
                      Abstract Summary:
                    </strong>{" "}
                    {RESEARCH_DATA.description}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
