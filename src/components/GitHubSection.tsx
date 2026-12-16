"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  BookMarked,
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

interface GitHubUser {
  login: string;
  name: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  bio: string | null;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

export function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [contribTotal, setContribTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGitHub = async () => {
    setLoading(true);
    setError(null);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
        fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(
          `GitHub API unavailable (${userRes.status}/${reposRes.status})`
        );
      }

      const userData = (await userRes.json()) as GitHubUser;
      const reposData = (await reposRes.json()) as GitHubRepo[];
      setUser(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);

      // Public contribution heatmap endpoint (optional external service with silent fallback)
      try {
        const contribRes = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=last`
        );
        if (contribRes.ok) {
          const contribData = (await contribRes.json()) as ContributionsResponse;
          if (Array.isArray(contribData.contributions)) {
            setContributions(contribData.contributions.slice(-140));
          }
          if (contribData.total?.lastYear !== undefined) {
            setContribTotal(contribData.total.lastYear);
          }
        }
      } catch {
        // Graceful fallback: heatmap stays hidden/noted if contribution API is unreachable
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load live GitHub data right now."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHub();
  }, []);

  // Compute language distribution strictly from fetched repos
  const languageCounts = repos.reduce<Record<string, number>>((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});
  const totalLangRepos = Object.values(languageCounts).reduce((a, b) => a + b, 0);
  const topLanguages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const featuredRepos = repos
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);

  const LEVEL_COLORS = [
    "bg-slate-200 dark:bg-slate-800/80",
    "bg-cyan-900/50 dark:bg-cyan-900/70",
    "bg-cyan-700/70 dark:bg-cyan-700",
    "bg-cyan-500/85 dark:bg-cyan-500",
    "bg-blue-400 dark:bg-cyan-300",
  ];

  return (
    <section id="github" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Open Source & Code"
          title="Live GitHub"
          highlight="Engineering Activity"
          subtitle={`Fetched directly from public GitHub APIs for @${PROFILE.githubUsername}—with graceful fallback and zero fabricated metrics.`}
        />

        {loading ? (
          <div className="glass-panel grid gap-5 rounded-3xl p-8 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-32 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60"
              />
            ))}
          </div>
        ) : error ? (
          <div className="glass-panel flex flex-col items-center justify-between gap-4 rounded-3xl border border-amber-500/30 p-8 text-center sm:flex-row sm:text-left">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Live GitHub API Temporarily Unavailable
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {error}. Visit GitHub directly to inspect repositories and commit
                  history.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={fetchGitHub}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
              >
                <Github className="h-3.5 w-3.5" />
                Open GitHub
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Top Summary Row */}
            <div className="grid gap-5 md:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6 md:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-500">
                      <Github className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        @{user?.login ?? PROFILE.githubUsername}
                      </h3>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        Verified Public GitHub Profile
                      </p>
                    </div>
                  </div>
                  <a
                    href={user?.html_url ?? PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub Profile"
                    className="rounded-xl border border-slate-300/70 p-2 text-slate-600 hover:border-cyan-400 hover:text-cyan-400 dark:border-slate-700 dark:text-slate-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-slate-200/70 bg-slate-100/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex items-center gap-1 font-mono text-[11px] text-slate-500">
                      <BookMarked className="h-3.5 w-3.5 text-cyan-500" />
                      Repos
                    </div>
                    <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {user?.public_repos ?? 0}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/70 bg-slate-100/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex items-center gap-1 font-mono text-[11px] text-slate-500">
                      <Users className="h-3.5 w-3.5 text-blue-500" />
                      Followers
                    </div>
                    <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {user?.followers ?? 0}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/70 bg-slate-100/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="font-mono text-[11px] text-slate-500">
                      Contribs (1y)
                    </div>
                    <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {contribTotal !== null ? contribTotal : "—"}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Most-Used Languages */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-panel rounded-3xl p-6 md:col-span-7"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Most-Used Languages Across Public Repositories
                  </h3>
                  <span className="font-mono text-xs text-slate-500">
                    {totalLangRepos} tagged repos
                  </span>
                </div>

                {topLanguages.length > 0 ? (
                  <div className="mt-5 space-y-3">
                    {topLanguages.map(([lang, count]) => {
                      const pct = Math.round((count / totalLangRepos) * 100);
                      return (
                        <div key={lang}>
                          <div className="mb-1 flex justify-between font-mono text-xs text-slate-700 dark:text-slate-300">
                            <span>{lang}</span>
                            <span>
                              {count} repo{count > 1 ? "s" : ""} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                    No primary language metadata returned for public repositories.
                  </p>
                )}
              </motion.div>
            </div>

            {/* Contribution Heatmap */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Recent Contribution Activity (Last 20 Weeks)
                </h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {contributions.length > 0
                    ? "Live public GitHub contribution feed"
                    : "Contribution heatmap service unavailable — view on GitHub"}
                </span>
              </div>

              {contributions.length > 0 ? (
                <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-1">
                  {contributions.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.date}: ${day.count} contributions`}
                      className={`h-3.5 w-3.5 rounded-[3px] ${
                        LEVEL_COLORS[Math.min(Math.max(day.level, 0), 4)]
                      }`}
                    />
                  ))}
                </div>
              ) : (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-cyan-600 hover:underline dark:text-cyan-400"
                >
                  Open contribution graph on github.com/{PROFILE.githubUsername}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Featured Repositories */}
            {featuredRepos.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {featuredRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {repo.name}
                        </h4>
                        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {repo.description || "Public repository on GitHub."}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{repo.language ?? "Multi-language"}</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-amber-400" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5 text-cyan-400" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
