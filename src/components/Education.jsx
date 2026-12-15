import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, School } from 'lucide-react';
import { EDUCATION } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            05 / Education
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Academic Background
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-3xl"
              />

              <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-glow">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {edu.yearStatus}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-300">
                      Specialization: {edu.specialization}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-300 sm:flex-row lg:flex-col lg:items-end">
                  <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-100/70 px-3.5 py-2 dark:border-white/10 dark:bg-white/[0.04]">
                    <School className="h-4 w-4 text-violet-500" />
                    <span>{edu.institution}</span>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-100/70 px-3.5 py-2 font-mono dark:border-white/10 dark:bg-white/[0.04]">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    <span>{edu.graduationYear}</span>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 border-t border-slate-200/70 pt-5 dark:border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <BookOpen className="h-3.5 w-3.5 text-violet-500" />
                  <span>Relevant Coursework</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-xl border border-slate-200/80 bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
