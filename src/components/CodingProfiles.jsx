import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  GitFork,
  Github,
  Loader2,
  RefreshCw,
  Star,
  Terminal,
  Trophy,
} from 'lucide-react';
import { CODING_PROFILES, PROFILE } from '../data/profile';

const PROFILE_ICONS = {
  github: Github,
  leetcode: Code2,
  codeforces: Trophy,
};

export default function CodingProfiles() {
  const githubUsername = PROFILE.social.github.username?.trim();
  const [ghState, setGhState] = useState({
    loading: false,
    error: null,
    user: null,
    repos: [],
  });

  const fetchGitHubData = useCallback(async () => {
    if (!githubUsername) return;
    setGhState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(githubUsername)}`),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?sort=updated&per_page=3`
        ),
      ]);
      if (!userRes.ok) {
        throw new Error(`GitHub API returned status ${userRes.status}`);
      }
      const user = await userRes.json();
      const repos = reposRes.ok ? await reposRes.json() : [];
      setGhState({ loading: false, error: null, user, repos: Array.isArray(repos) ? repos : [] });
    } catch (err) {
      setGhState({
        loading: false,
        error: err?.message || 'Unable to load GitHub API data right now.',
        user: null,
        repos: [],
      });
    }
  }, [githubUsername]);

  useEffect(() => {
    fetchGitHubData();
  }, [fetchGitHubData]);

  return (
    <section id="coding-profiles" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            07 / Coding Profiles
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Competitive Programming &amp; Open Source
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Connect across GitHub, LeetCode, and Codeforces. Profile handles and URLs are editable in{' '}
            <code className="font-mono text-xs text-violet-600 dark:text-violet-400">
              src/data/profile.js
            </code>
            .
          </p>
        </motion.div>

        {/* 3 Coding Profile Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CODING_PROFILES.map((item, idx) => {
            const Icon = PROFILE_ICONS[item.id] || Terminal;
            return (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-500" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-violet-600 dark:text-violet-400">
                    {item.handle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.tagline}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs font-semibold text-slate-700 dark:border-white/10 dark:text-slate-300">
                  <span>Open Profile</span>
                  {item.isPlaceholder && (
                    <span className="rounded-full bg-slate-200/70 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/10 dark:text-slate-400">
                      Editable Link
                    </span>
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Live GitHub API Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="glass-panel mt-8 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Live GitHub API Integration
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {githubUsername
                    ? `Fetching live public data for @${githubUsername}`
                    : 'Set PROFILE.social.github.username in src/data/profile.js to display live repositories and public stats.'}
                </p>
              </div>
            </div>

            {githubUsername && (
              <button
                type="button"
                onClick={fetchGitHubData}
                disabled={ghState.loading}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-violet-400 disabled:opacity-60 dark:border-white/10 dark:text-slate-200"
              >
                {ghState.loading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="h-3.5 w-3.5" />
                )}
                <span>Refresh</span>
              </button>
            )}
          </div>

          {ghState.error && (
            <p className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
              {ghState.error}
            </p>
          )}

          {ghState.user && (
            <div className="mt-6 space-y-5">
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="rounded-xl border border-slate-200/80 bg-slate-100/70 px-3 py-1.5 font-mono dark:border-white/10 dark:bg-white/[0.04]">
                  Public Repos: {ghState.user.public_repos}
                </span>
                <span className="rounded-xl border border-slate-200/80 bg-slate-100/70 px-3 py-1.5 font-mono dark:border-white/10 dark:bg-white/[0.04]">
                  Followers: {ghState.user.followers}
                </span>
                <span className="rounded-xl border border-slate-200/80 bg-slate-100/70 px-3 py-1.5 font-mono dark:border-white/10 dark:bg-white/[0.04]">
                  Following: {ghState.user.following}
                </span>
              </div>

              {ghState.repos.length > 0 && (
                <div className="grid gap-4 md:grid-cols-3">
                  {ghState.repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 transition hover:border-violet-400/50 dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {repo.name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                        {repo.description || 'Repository on GitHub'}
                      </p>
                      <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {repo.language && <span>{repo.language}</span>}
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" /> {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3" /> {repo.forks_count}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
