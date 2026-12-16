"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/education";
import { SectionHeading } from "./SectionHeading";

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Journey"
          title="Education"
          highlight="Timeline"
          subtitle="Structured engineering and analytical foundation from secondary schooling in Ranchi to B.Tech CSE (AI & ML) in Kolkata."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Gradient Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-400 to-violet-500 sm:left-4"
          />

          <div className="space-y-8">
            {EDUCATION.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-white dark:bg-[#05070e] sm:-left-[30px]"
                >
                  {entry.current && (
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                  )}
                </span>

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                          <GraduationCap className="h-3.5 w-3.5" />
                          {entry.duration}
                        </span>
                        {entry.current && (
                          <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                        {entry.degree}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-cyan-300">
                        {entry.institution}
                      </p>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                        {entry.field}
                      </p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end">
                      <div className="rounded-2xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-center">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-violet-600 dark:text-violet-300">
                          {entry.scoreLabel}
                        </p>
                        <p className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                          {entry.scoreValue}
                        </p>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {entry.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    {entry.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
