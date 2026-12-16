"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Mail,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticWrap } from "./MagneticButton";
import { NeuralNetworkCanvas } from "./three/NeuralNetworkCanvas";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState<string>(
    PROFILE.typingRoles[0]
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(PROFILE.typingRoles[0]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
    } else {
      const nextText = isDeleting
        ? currentRole.slice(0, displayedText.length - 1)
        : currentRole.slice(0, displayedText.length + 1);
      timeoutId = window.setTimeout(
        () => setDisplayedText(nextText),
        isDeleting ? 38 : 68
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex, prefersReducedMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      {/* Ambient Hero Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Profile Avatar + Status Badge */}
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <div className="animated-gradient-border rounded-full p-[3px] shadow-lg shadow-cyan-500/20">
              <div className="relative h-20 w-20 overflow-hidden rounded-full bg-slate-900 sm:h-24 sm:w-24">
                <Image
                  src={PROFILE.profileImagePath}
                  alt={PROFILE.fullName}
                  fill
                  sizes="96px"
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to AI/ML &amp; Software Engineering Roles
              </span>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                {PROFILE.educationSummary} · {PROFILE.graduationYear} Batch
              </span>
            </div>
          </div>

          <p className="font-mono text-sm uppercase tracking-[0.22em] text-blue-600 dark:text-cyan-400">
            Hello, I&apos;m
          </p>

          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            <span className="gradient-text-animated">{PROFILE.fullName}</span>
          </h1>

          {/* Animated Typing Role */}
          <div
            className="mt-4 flex min-h-[2.25rem] items-center gap-2.5 font-mono text-lg font-medium text-slate-800 dark:text-slate-200 sm:text-xl"
            aria-live="polite"
          >
            <Terminal className="h-5 w-5 shrink-0 text-cyan-500" />
            <span>{displayedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-6 w-0.5 bg-cyan-400 animate-pulse"
            />
          </div>

          {/* Tagline */}
          <p className="mt-5 max-w-2xl border-l-2 border-cyan-500/60 pl-4 font-display text-base font-medium italic text-slate-700 dark:text-cyan-200/90 sm:text-lg">
            &ldquo;{PROFILE.tagline}&rdquo;
          </p>

          {/* Short Introduction */}
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.heroIntro}
          </p>

          {/* Four Interactive Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticWrap>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href={PROFILE.resumePath}
                download="Dhananjay_Kumar_Singh_Resume.pdf"
                className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-cyan-400/60 hover:text-cyan-600 dark:text-slate-100 dark:hover:text-cyan-300"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-400/60 hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-300"
              >
                <Github className="h-4 w-4" />
                View GitHub
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href="#contact"
                className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-violet-400/60 hover:text-violet-600 dark:text-slate-100 dark:hover:text-violet-300"
              >
                <Mail className="h-4 w-4" />
                Let&apos;s Connect
              </a>
            </MagneticWrap>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Neural Network */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-3xl border border-cyan-500/20 p-3 shadow-2xl shadow-blue-500/10">
            <div className="flex items-center justify-between border-b border-slate-200/60 px-3 pb-2.5 pt-1 dark:border-slate-800/80">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                  neural_topology.3d
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Move cursor to interact
              </span>
            </div>

            <NeuralNetworkCanvas />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 px-3 pt-2.5 text-[11px] font-mono text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
              <span>5-Layer Forward Topology</span>
              <span className="text-cyan-600 dark:text-cyan-400">
                WebGL · Real-time Signal Pulses
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-mono text-slate-500 transition-colors hover:text-cyan-400 dark:text-slate-400 sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-cyan-400" />
        </motion.span>
      </motion.a>
    </section>
  );
}
