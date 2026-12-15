import { motion } from 'framer-motion';
import {
  Bot,
  Brain,
  Cpu,
  Database,
  Lightbulb,
  MessageSquareCode,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { EXPERIENCE, PROFILE } from '../data/profile';

const FOCUS_ICONS = {
  'Artificial Intelligence': Bot,
  'Machine Learning': Cpu,
  'Generative AI': Sparkles,
  'Large Language Models': Brain,
  'Natural Language Processing': MessageSquareCode,
  'Data Science': Database,
  'Problem Solving': Lightbulb,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            01 / About Me
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Engineering Intelligence from Data to Deployment
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <p className="text-lg font-medium leading-relaxed text-slate-900 dark:text-slate-100">
              {PROFILE.aboutSummary}
            </p>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-white/10">
              <div className="flex items-center gap-2 rounded-xl bg-violet-500/10 px-3.5 py-2 text-xs font-medium text-violet-700 dark:text-violet-300">
                <UserCheck className="h-4 w-4" />
                <span>
                  {EXPERIENCE[0].role} @ {EXPERIENCE[0].company}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200/80 px-3.5 py-2 text-xs font-medium text-slate-600 dark:border-white/10 dark:text-slate-300">
                B.Tech (Third Year)
              </div>
            </div>
          </motion.div>

          {/* Core Interest Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core Domains of Interest
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {PROFILE.focusAreas.map((area) => {
                const Icon = FOCUS_ICONS[area] || Sparkles;
                return (
                  <div
                    key={area}
                    className="group flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 transition hover:border-violet-500/40 hover:bg-violet-500/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-400/40"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-blue-500/15 text-violet-600 transition group-hover:scale-105 dark:text-violet-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {area}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
