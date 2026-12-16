"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Compass,
  Flag,
  HeartPulse,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  ACHIEVEMENT_GALLERY,
  LEADERSHIP_TRAITS,
  NCC_ACHIEVEMENTS,
  type GalleryPlaceholderItem,
} from "@/data/achievements";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

type GalleryFilter = "All" | GalleryPlaceholderItem["category"];

export function AchievementsSection() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [activePhoto, setActivePhoto] = useState<GalleryPlaceholderItem | null>(
    null
  );

  const visibleGallery =
    filter === "All"
      ? ACHIEVEMENT_GALLERY
      : ACHIEVEMENT_GALLERY.filter((item) => item.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Character & Service"
          title="Leadership &"
          highlight="National Achievements"
          subtitle="Discipline, teamwork, and composure under pressure forged through the National Cadet Corps — Air Wing and national-level representation."
        />

        {/* Core Leadership Banner + Traits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="glass-panel mb-8 rounded-3xl border border-cyan-500/25 p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/35 bg-blue-500/10 px-3.5 py-1 font-mono text-xs text-blue-700 dark:text-cyan-300">
                <ShieldCheck className="h-4 w-4" />
                National Cadet Corps — Air Wing
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Engineering Mindset Backed by Cadet Discipline
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Serving as an NCC Air Wing Cadet alongside Computer Science &amp; AI/ML
                studies has shaped how I collaborate in high-accountability teams,
                communicate clearly, and execute under pressure.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
              {LEADERSHIP_TRAITS.map((trait) => (
                <span
                  key={trait}
                  className="rounded-xl border border-cyan-500/30 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-violet-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-800 dark:text-cyan-200"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {NCC_ACHIEVEMENTS.map((item, idx) => {
            const Icon =
              item.id === "aivsc-2026"
                ? Flag
                : item.id === "medical-attachment"
                  ? HeartPulse
                  : Compass;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] text-violet-700 dark:text-violet-300">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-blue-600 dark:text-cyan-400">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                {item.location && (
                  <div className="mt-5 flex items-center gap-1.5 border-t border-slate-200/70 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                    {item.location}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Photograph Gallery */}
        <div className="mt-12 glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 dark:border-slate-800 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                <Camera className="h-4 w-4" />
                NCC &amp; Achievement Gallery
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                Camp Moments, Certificates &amp; Activities
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Replaceable placeholder slots ready for verified photographs in{" "}
                <code className="font-mono">public/images/ncc/</code>.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "NCC Camp", "Activity", "Certificate"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={cn(
                      "rounded-xl px-3 py-1.5 font-mono text-xs transition-colors",
                      filter === cat
                        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                        : "border border-slate-300/70 text-slate-600 hover:border-cyan-400 dark:border-slate-700 dark:text-slate-300"
                    )}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleGallery.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setActivePhoto(slot)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100/70 text-left transition-all hover:border-cyan-400/60 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-slate-900 via-[#0a132c] to-slate-950 dark:border-slate-800">
                  {slot.hasImage ? (
                    <Image
                      src={slot.imagePath}
                      alt={slot.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 px-4 text-center">
                      <Camera className="h-7 w-7 text-cyan-400/80" />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                        Photo Placeholder
                      </span>
                    </div>
                  )}
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300 backdrop-blur-sm">
                    {slot.category}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {slot.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {slot.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl rounded-3xl border border-cyan-500/30 bg-white p-6 dark:bg-[#080d1c]"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close gallery preview"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 hover:border-cyan-400 dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs text-cyan-500">
                {activePhoto.category}
              </span>
              <h4
                id="gallery-modal-title"
                className="mt-1 pr-10 font-display text-xl font-bold text-slate-900 dark:text-white"
              >
                {activePhoto.title}
              </h4>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800">
                {activePhoto.hasImage ? (
                  <div className="relative h-72 w-full bg-slate-950">
                    <Image
                      src={activePhoto.imagePath}
                      alt={activePhoto.title}
                      fill
                      sizes="560px"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 bg-slate-100/70 p-8 text-center dark:bg-slate-900/70">
                    <Camera className="h-10 w-10 text-cyan-400" />
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {activePhoto.caption}
                    </p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Upload image to <code>public{activePhoto.imagePath}</code> and set{" "}
                      <code>hasImage: true</code> in <code>src/data/achievements.ts</code>.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
