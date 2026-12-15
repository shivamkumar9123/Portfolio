import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Info, Layers, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeCategory));

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              03 / Featured Projects
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              AI &amp; Machine Learning Showcase
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
              Selected projects spanning NLP resume intelligence, financial fraud detection, and predictive healthcare systems.
            </p>
          </div>

          {/* Category Filters */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-glow'
                    : 'glass-pill text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        <motion.div layout className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
              >
                {/* Preview Image */}
                <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200/70 bg-slate-950 dark:border-white/10">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-0.5 text-[11px] font-medium text-slate-100 backdrop-blur-md"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-violet-600 dark:text-violet-400">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={
                          project.urlsArePlaceholders
                            ? 'Placeholder URL — update in src/data/projects.js'
                            : 'View source on GitHub'
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={
                          project.urlsArePlaceholders
                            ? 'Placeholder URL — update in src/data/projects.js'
                            : 'Open live demo'
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600/90 to-blue-600/90 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Project Details</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs font-medium text-violet-700 dark:text-violet-300"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-violet-600 dark:text-violet-400">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950 dark:border-white/10">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-3 py-1 font-mono text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.urlsArePlaceholders && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Repository, live demo links, and preview image are editable in{' '}
                    <code className="font-mono font-semibold">src/data/projects.js</code>.
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-200/70 pt-4 dark:border-white/10">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-violet-400 dark:border-white/15 dark:text-slate-200"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
