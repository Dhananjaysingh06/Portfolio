"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  ExternalLink,
  Flame,
  SlidersHorizontal,
  Target,
  TrendingUp,
} from "lucide-react";
import { CODING_CONFIG } from "@/data/coding";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

interface TrackerState {
  completedDays: number;
  problemsSolved: number;
  currentStreak: number;
  isConfigured: boolean;
}

const STORAGE_KEY = "dks-coding-tracker-v1";

export function CodingSection() {
  const [tracker, setTracker] = useState<TrackerState>({
    completedDays: CODING_CONFIG.trackerDefaults.completedDays,
    problemsSolved: CODING_CONFIG.trackerDefaults.problemsSolved,
    currentStreak: CODING_CONFIG.trackerDefaults.currentStreak,
    isConfigured: CODING_CONFIG.trackerDefaults.isConfigured,
  });
  const [showConfig, setShowConfig] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<TrackerState>;
        if (
          typeof parsed.completedDays === "number" &&
          typeof parsed.problemsSolved === "number" &&
          typeof parsed.currentStreak === "number"
        ) {
          setTracker({
            completedDays: Math.min(Math.max(0, parsed.completedDays), CODING_CONFIG.trackerDefaults.targetDays),
            problemsSolved: Math.max(0, parsed.problemsSolved),
            currentStreak: Math.max(0, parsed.currentStreak),
            isConfigured: true,
          });
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateTracker = (patch: Partial<TrackerState>) => {
    const next: TrackerState = {
      ...tracker,
      ...patch,
      isConfigured: true,
    };
    setTracker(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const resetTracker = () => {
    const defaults: TrackerState = {
      completedDays: CODING_CONFIG.trackerDefaults.completedDays,
      problemsSolved: CODING_CONFIG.trackerDefaults.problemsSolved,
      currentStreak: CODING_CONFIG.trackerDefaults.currentStreak,
      isConfigured: CODING_CONFIG.trackerDefaults.isConfigured,
    };
    setTracker(defaults);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const progressPct = Math.round(
    (tracker.completedDays / CODING_CONFIG.trackerDefaults.targetDays) * 100
  );

  // Build 150-day grid blocks grouped cleanly (15 x 10)
  const totalBlocks = CODING_CONFIG.trackerDefaults.targetDays;

  return (
    <section id="coding" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="DSA & Problem Solving"
          title={CODING_CONFIG.sectionTitle}
          highlight=""
          subtitle="Disciplined Java Data Structures & Algorithms practice centered on complexity efficiency, clean invariants, and intermediate problem solving."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: 150 Days Tracker Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/35 bg-orange-500/10 px-3 py-1 font-mono text-xs text-orange-600 dark:text-orange-300">
                    <Code2 className="h-3.5 w-3.5" />
                    Primary Language: {CODING_CONFIG.primaryLanguage}
                  </span>
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                    {CODING_CONFIG.platform}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {CODING_CONFIG.challengeName}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {CODING_CONFIG.focusLevel}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowConfig((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 px-3 py-2 font-mono text-xs text-slate-700 transition-colors hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-300"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {showConfig ? "Hide Config" : "Configure Tracker"}
              </button>
            </div>

            {/* Metrics Row */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/70 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Target className="h-4 w-4 text-cyan-500" />
                  Challenge Progress
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {tracker.completedDays}
                  <span className="text-sm font-normal text-slate-500">
                    {" "}
                    / {CODING_CONFIG.trackerDefaults.targetDays} days
                  </span>
                </p>
                <p className="mt-0.5 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                  {progressPct}% complete
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/70 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  Problems Solved
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {tracker.problemsSolved}
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {tracker.isConfigured ? "Configured count" : "Set in coding.ts"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/70 bg-slate-100/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Flame className="h-4 w-4 text-violet-500" />
                  Current Streak
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {tracker.currentStreak}
                  <span className="text-sm font-normal text-slate-500"> days</span>
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {tracker.isConfigured ? "Active log" : "Configurable"}
                </p>
              </div>
            </div>

            {/* Linear Progress Bar */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>150-Day Milestone Bar</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-violet-500"
                />
              </div>
            </div>

            {/* 150-Day Grid Visualization */}
            <div className="mt-5 rounded-2xl border border-slate-200/70 bg-slate-100/60 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span>150-Day Matrix (1 cell = 1 day)</span>
                <span>
                  {tracker.isConfigured
                    ? "Local preview / configured"
                    : "Default 0/150 (No fabricated stats)"}
                </span>
              </div>
              <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1 sm:grid-cols-[repeat(30,minmax(0,1fr))]">
                {Array.from({ length: totalBlocks }, (_, idx) => {
                  const filled = idx < tracker.completedDays;
                  return (
                    <span
                      key={idx}
                      title={`Day ${idx + 1}`}
                      className={cn(
                        "aspect-square rounded-[3px] transition-colors",
                        filled
                          ? "bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_6px_rgba(6,182,212,0.45)]"
                          : "bg-slate-300/70 dark:bg-slate-800/80"
                      )}
                    />
                  );
                })}
              </div>
            </div>

            {/* Configurable Tracker Controls */}
            {showConfig && (
              <div className="mt-5 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-4">
                <p className="font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  Update Progress Values (saved locally in browser; edit{" "}
                  <code>src/data/coding.ts</code> for permanent defaults)
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <label className="flex flex-col gap-1 text-xs font-mono text-slate-600 dark:text-slate-300">
                    Days Completed (0–150)
                    <input
                      type="number"
                      min={0}
                      max={150}
                      value={tracker.completedDays}
                      onChange={(e) =>
                        updateTracker({
                          completedDays: Math.min(
                            150,
                            Math.max(0, Number(e.target.value) || 0)
                          ),
                        })
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-mono text-slate-600 dark:text-slate-300">
                    Problems Solved
                    <input
                      type="number"
                      min={0}
                      value={tracker.problemsSolved}
                      onChange={(e) =>
                        updateTracker({
                          problemsSolved: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-mono text-slate-600 dark:text-slate-300">
                    Current Streak
                    <input
                      type="number"
                      min={0}
                      value={tracker.currentStreak}
                      onChange={(e) =>
                        updateTracker({
                          currentStreak: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </label>
                </div>
                <button
                  type="button"
                  onClick={resetTracker}
                  className="mt-3 font-mono text-xs text-slate-500 underline hover:text-cyan-400"
                >
                  Reset to coding.ts defaults
                </button>
              </div>
            )}

            {/* LeetCode Profile Link */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800">
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {CODING_CONFIG.isLeetCodePlaceholder
                  ? "LeetCode URL placeholder configured in src/data/coding.ts"
                  : "Verified LeetCode Profile"}
              </p>
              <a
                href={CODING_CONFIG.leetcodeProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-700 transition-colors hover:bg-cyan-500/20 dark:text-cyan-300"
              >
                LeetCode Profile{" "}
                {CODING_CONFIG.isLeetCodePlaceholder ? "(Placeholder)" : ""}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Topic-Wise Practice & Complexity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Topic-Wise Java Practice
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Structured revision across core patterns and continued algorithmic growth
              </p>

              <div className="mt-5 space-y-2.5">
                {CODING_CONFIG.topics.map((item) => (
                  <div
                    key={item.topic}
                    className="rounded-2xl border border-slate-200/70 bg-slate-100/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {item.topic}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 font-mono text-[10px]",
                          item.category === "Core Mastery"
                            ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                            : item.category === "Active Practice"
                              ? "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                              : "bg-violet-500/15 text-violet-700 dark:text-violet-300"
                        )}
                      >
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-300">
                <Cpu className="h-4 w-4" />
                Algorithmic Complexity Analysis
              </div>
              <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {CODING_CONFIG.complexityNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
