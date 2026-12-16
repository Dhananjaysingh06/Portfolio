"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Beaker,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  X,
} from "lucide-react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterTag,
  type ProjectItem,
} from "@/data/projects";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] =
    useState<ProjectFilterTag>("All Projects");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedFilter === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filters.includes(selectedFilter));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Engineering"
          title="Selected"
          highlight="AI & Full-Stack Projects"
          subtitle="Applied machine learning systems, NLP pipelines, and experimental deep learning architectures built with clean software engineering."
        />

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(filter)}
                className={cn(
                  "rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all",
                  active
                    ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 text-white shadow-md shadow-cyan-500/20"
                    : "glass-panel text-slate-600 hover:border-cyan-400/50 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Preview Image */}
                <div className="relative h-52 w-full overflow-hidden border-b border-slate-200/70 bg-slate-950 dark:border-slate-800">
                  <Image
                    src={project.imagePath}
                    alt={`${project.title} architecture preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-400/30 bg-slate-950/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300 backdrop-blur-md">
                      {project.filters[0]}
                    </span>
                    {project.statusBadge && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold backdrop-blur-md",
                          project.isExperimental
                            ? "border border-amber-400/40 bg-amber-500/20 text-amber-200"
                            : "border border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                        )}
                      >
                        {project.isExperimental && <Beaker className="h-3 w-3" />}
                        {project.statusBadge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                      {project.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                      {project.highlights.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Project Details
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-cyan-300"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                      >
                        Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cyan-500/30 bg-white p-6 shadow-2xl dark:bg-[#080d1c] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 transition-colors hover:border-cyan-400 hover:text-cyan-400 dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                    {activeProject.categoryLabel}
                  </span>
                  {activeProject.isExperimental && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 font-mono text-xs text-amber-700 dark:text-amber-300">
                      <Beaker className="h-3.5 w-3.5" />
                      Experimental Research Project
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {activeProject.subtitle}
                </p>
              </div>

              <div className="relative mt-6 h-56 w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950 dark:border-slate-800 sm:h-64">
                <Image
                  src={activeProject.imagePath}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeProject.longDescription}
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                    <Cpu className="h-4 w-4" />
                    System Flow
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                    {activeProject.architectureSummary}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    {activeProject.highlightsTitle}
                  </h4>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {activeProject.highlights.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 rounded-xl border border-slate-200/70 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    Technology Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-700 dark:text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-slate-200/70 pt-5 dark:border-slate-800">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    <Github className="h-4 w-4" />
                    View Source on GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {activeProject.liveDemoUrl && (
                    <a
                      href={activeProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                    >
                      Open Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
