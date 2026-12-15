import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import defaultAvatar from '../assets/profile-avatar.svg';

function useTypewriter(words, typingSpeed = 75, deletingSpeed = 42, pauseMs = 1500) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSubIndex(words[0].length);
      return undefined;
    }

    const currentWord = words[index];
    if (!deleting && subIndex === currentWord.length) {
      const pause = setTimeout(() => setDeleting(true), pauseMs);
      return () => clearTimeout(pause);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return undefined;
    }

    const timer = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(timer);
  }, [subIndex, index, deleting, words, typingSpeed, deletingSpeed, pauseMs]);

  return words[index].slice(0, subIndex);
}

export default function Hero() {
  const typedText = useTypewriter(PROFILE.typingRoles);
  const avatarSrc = PROFILE.profileImage || defaultAvatar;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-20 pt-12 sm:pb-28 sm:pt-20 lg:pt-24"
    >
      {/* Animated futuristic background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 top-8 h-80 w-80 rounded-full bg-violet-600/20 blur-[110px] dark:bg-violet-600/25"
        />
        <motion.div
          animate={{ x: [0, -26, 0], y: [0, 20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 top-28 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px] dark:bg-blue-600/25"
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <p className="text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            {PROFILE.title}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient">{PROFILE.name}</span>
          </h1>

          {/* Animated Typing Role */}
          <div className="mt-4 flex items-center gap-2 font-mono text-base text-slate-700 dark:text-slate-300 sm:text-lg">
            <Terminal className="h-4 w-4 text-violet-500" aria-hidden="true" />
            <span>Focus:</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {typedText}
              <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-violet-500 align-middle" />
            </span>
          </div>

          <p className="mt-5 text-xl font-medium leading-snug text-slate-800 dark:text-slate-100 sm:text-2xl">
            &ldquo;{PROFILE.headline}&rdquo;
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {PROFILE.heroIntro}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={PROFILE.resumeUrl}
              download="Shivam_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-violet-400 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-violet-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 text-violet-500" />
            </a>

            <a
              href={PROFILE.social.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Shivam Kumar's GitHub profile"
              title={
                PROFILE.social.github.isPlaceholder
                  ? 'Editable GitHub placeholder — update in src/data/profile.js'
                  : 'GitHub Profile'
              }
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.social.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Shivam Kumar's LinkedIn profile"
              title={
                PROFILE.social.linkedin.isPlaceholder
                  ? 'Editable LinkedIn placeholder — update in src/data/profile.js'
                  : 'LinkedIn Profile'
              }
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Visual Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-5">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/25 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-blue-500/25 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950 dark:border-white/10">
              <img
                src={avatarSrc}
                alt={`${PROFILE.name} profile visual`}
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                <Sparkles className="h-4 w-4 text-violet-500" />
                <span>AI • ML • LLM • Python</span>
              </div>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-600 dark:text-blue-300">
                B.Tech • 3rd Year
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
