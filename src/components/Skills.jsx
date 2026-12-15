import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Binary,
  Box,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Github,
  Leaf,
  LineChart,
  MessageSquareText,
  Palette,
  Sparkles,
  SquareCode,
  Table2,
  Terminal,
  Workflow,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
  Terminal,
  Cpu,
  Code2,
  Workflow,
  Table2,
  Binary,
  LineChart,
  MessageSquareText,
  BrainCircuit,
  Sparkles,
  FileCode,
  Palette,
  Atom,
  Leaf,
  Database,
  GitBranch,
  Github,
  Box,
  SquareCode,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              02 / Technical Skills
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Technology Stack &amp; Tooling
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
              Core languages, machine learning libraries, AI concepts, web technologies, databases, and developer tools I build with.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                  : 'glass-pill text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              All Stack
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                    : 'glass-pill text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`glass-panel group relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 ${category.borderAccent}`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${category.gradient} opacity-50 blur-2xl transition-opacity duration-300 group-hover:opacity-90`}
              />

              <div className="relative">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {category.subtitle}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => {
                    const IconComponent = ICON_MAP[skill.icon] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2.5 rounded-2xl border border-slate-200/70 bg-slate-50/75 p-2.5 transition hover:border-violet-400/50 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-400/40 dark:hover:bg-white/[0.07]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-blue-500/15 text-violet-600 dark:text-violet-300">
                          <IconComponent className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {skill.name}
                          </div>
                          <div className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                            {skill.level}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
