import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            04 / Experience
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Industry &amp; Internship Experience
          </h2>
        </motion.div>

        <div className="relative mt-10 space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-blue-500/40 before:to-transparent md:before:block">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative md:pl-14"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute left-2.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-violet-500 bg-slate-50 shadow-glow dark:bg-[#06070d] md:flex"
              >
                <span className="h-2 w-2 rounded-full bg-violet-500" />
              </span>

              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-600 dark:text-violet-300">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                        {item.type}
                      </span>
                      <h3 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
                        {item.role} –{' '}
                        <span className="text-gradient">{item.company}</span>
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/70 px-3 py-1.5 font-mono dark:border-white/10 dark:bg-white/[0.04]">
                      <Calendar className="h-3.5 w-3.5 text-violet-500" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/70 px-3 py-1.5 font-mono dark:border-white/10 dark:bg-white/[0.04]">
                      <MapPin className="h-3.5 w-3.5 text-blue-500" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {item.description}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Responsibilities
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-200/70 pt-5 dark:border-white/10">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Technologies &amp; Tools
                  </h4>

                  {item.techGroups?.length > 0 ? (
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {item.techGroups.map((group) => (
                        <div
                          key={group.category}
                          className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3 dark:border-white/10 dark:bg-white/[0.02]"
                        >
                          <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                            {group.category}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {group.items.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-slate-200/80 bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
