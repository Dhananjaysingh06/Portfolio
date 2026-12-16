"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/70 bg-white/60 backdrop-blur-md dark:border-cyan-500/15 dark:bg-[#05070e]/85">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-slate-900 dark:text-white">
            {PROFILE.footerTitle}
          </p>
          <p className="mt-1 font-mono text-xs text-cyan-600 dark:text-cyan-400">
            {PROFILE.footerTagline}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 transition-colors hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 transition-colors hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 transition-colors hover:border-cyan-400 hover:text-cyan-500 dark:border-slate-700 dark:text-slate-300"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
          © {year} {PROFILE.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
