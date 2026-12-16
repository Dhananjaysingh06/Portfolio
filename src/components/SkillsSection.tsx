"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Boxes,
  BrainCircuit,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  MessageSquareText,
  Network,
  Sparkles,
} from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILL_LEVEL_META,
  type SkillCategory,
  type SkillLevel,
} from "@/data/skills";
import { SectionHeading } from "./SectionHeading";
import { TechLogo } from "./TechLogo";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<
  SkillCategory["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Code2,
  BrainCircuit,
  Network,
  MessageSquareText,
  Sparkles,
  GitBranch,
  Globe,
  Boxes,
  Database,
  Cpu,
};

const LEVEL_DOT: Record<SkillLevel, string> = {
  practical: "bg-cyan-400",
  foundational: "bg-blue-500",
  exploring: "bg-violet-400",
};

export function SkillsSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "programming-languages": true,
    dsa: true,
    "generative-ai": true,
  });
  const [activeLevel, setActiveLevel] = useState<SkillLevel | "all">("all");

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Capabilities"
          title="Interactive"
          highlight="Skills Matrix"
          subtitle="Organized by real engineering context—distinguishing hands-on practical experience, foundational computer science knowledge, and areas of ongoing exploration."
        />

        {/* Level Legend & Filter */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200/70 bg-white/60 p-4 backdrop-blur-md dark:border-cyan-500/15 dark:bg-slate-900/45 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveLevel("all")}
              className={cn(
                "rounded-xl px-3.5 py-1.5 font-mono text-xs transition-all",
                activeLevel === "all"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm"
                  : "border border-slate-300/70 text-slate-600 hover:border-cyan-400 dark:border-slate-700 dark:text-slate-300"
              )}
            >
              All Competencies
            </button>
            {(Object.keys(SKILL_LEVEL_META) as SkillLevel[]).map((level) => {
              const meta = SKILL_LEVEL_META[level];
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setActiveLevel(level)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 font-mono text-xs transition-all",
                    activeLevel === level
                      ? "border-cyan-400 bg-cyan-500/20 text-cyan-800 dark:text-cyan-200"
                      : "border-slate-300/70 text-slate-600 hover:border-cyan-400/60 dark:border-slate-700 dark:text-slate-300"
                  )}
                >
                  <span className={cn("h-2 w-2 rounded-full", LEVEL_DOT[level])} />
                  {meta.label}
                </button>
              );
            })}
          </div>
          <p className="text-center font-mono text-[11px] text-slate-500 dark:text-slate-400 lg:text-right">
            Click any card header to expand technical context · No arbitrary percentages
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            const isExpanded = Boolean(expandedIds[category.id]);
            const visibleItems =
              activeLevel === "all"
                ? category.items
                : category.items.filter((item) => item.level === activeLevel);

            if (activeLevel !== "all" && visibleItems.length === 0) {
              return null;
            }

            const accentRing =
              category.accent === "cyan"
                ? "from-cyan-500/15 to-blue-500/10 text-cyan-500 dark:text-cyan-300"
                : category.accent === "violet"
                  ? "from-violet-500/15 to-blue-500/10 text-violet-500 dark:text-violet-300"
                  : "from-blue-500/15 to-cyan-500/10 text-blue-500 dark:text-blue-300";

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.28) }}
                className={cn(
                  "glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6",
                  category.spanClass ?? "lg:col-span-4"
                )}
              >
                <div>
                  {/* Card Header */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(category.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start justify-between gap-3 text-left"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={cn(
                          "mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-500/20 bg-gradient-to-br",
                          accentRing
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {category.title}
                          </h3>
                          {category.highlightBadge && (
                            <span className="rounded-full border border-violet-500/35 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                              {category.highlightBadge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={cn(
                        "mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200",
                        isExpanded && "rotate-180 text-cyan-400"
                      )}
                    />
                  </button>

                  {/* Expandable Description */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3.5 rounded-xl border border-slate-200/70 bg-slate-100/70 p-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/55 dark:text-slate-300">
                          {category.summary}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Skill Badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {visibleItems.map((item) => {
                      const levelMeta = SKILL_LEVEL_META[item.level];
                      return (
                        <div
                          key={item.name}
                          title={`${levelMeta.label}${item.note ? ` · ${item.note}` : ""}`}
                          className={cn(
                            "group inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-transform hover:-translate-y-0.5",
                            levelMeta.badgeClass
                          )}
                        >
                          {item.logoKey ? (
                            <TechLogo logoKey={item.logoKey} className="h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <span
                              className={cn(
                                "h-1.5 w-1.5 shrink-0 rounded-full",
                                LEVEL_DOT[item.level]
                              )}
                            />
                          )}
                          <span>{item.name}</span>
                          {item.note && (
                            <span className="hidden font-mono text-[10px] opacity-75 sm:inline">
                              · {item.note}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
