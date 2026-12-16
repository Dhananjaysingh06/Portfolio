"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  Code2,
  GraduationCap,
  Layers,
  Microscope,
  Shield,
} from "lucide-react";
import { PROFILE, type AboutHighlight } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

const ICON_MAP: Record<AboutHighlight["iconName"], React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Calendar,
  Microscope,
  Layers,
  Code2,
  Shield,
};

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Intelligence with"
          highlight="Discipline & Craft"
          subtitle="Bridging Artificial Intelligence, Graph-Based Research, Full-Stack Software Architecture, and Java Algorithmic Problem Solving."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-slate-800">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  Profile Overview
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {PROFILE.fullName}
                </h3>
              </div>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-600 dark:text-blue-300">
                CGPA {PROFILE.cgpa}
              </span>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15.5px]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Animated Information Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {PROFILE.aboutHighlights.map((card, index) => {
              const Icon = ICON_MAP[card.iconName];
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-gradient-to-br from-blue-500/15 via-cyan-500/15 to-violet-500/15 text-cyan-600 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-blue-600 dark:text-cyan-400">
                    {card.subtitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
