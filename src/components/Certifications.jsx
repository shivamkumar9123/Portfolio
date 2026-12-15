import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Building2, Calendar, ExternalLink, Eye, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/profile';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            06 / Certifications
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Verified Certificates Gallery
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Authentic credentials, issuer details, completion dates, and interactive certificate previews.
          </p>
        </motion.div>

        {CERTIFICATIONS.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel mt-10 rounded-3xl p-8 text-center sm:p-12"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-600 dark:text-violet-300">
              <Award className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              Certificates Ready to Be Added
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              No placeholder or synthetic certificates are shown here. Add your verified certificate image, title, issuing organization, completion date, and credential link inside{' '}
              <code className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-xs text-slate-800 dark:bg-white/10 dark:text-violet-300">
                src/data/profile.js
              </code>{' '}
              to populate this gallery automatically.
            </p>

            {/* Gallery Schema Preview Chips */}
            <div className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 px-3 py-1 dark:border-white/10">
                <ShieldCheck className="h-3.5 w-3.5 text-violet-500" />
                Certificate Image
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 px-3 py-1 dark:border-white/10">
                <Award className="h-3.5 w-3.5 text-blue-500" />
                Title &amp; Organization
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 px-3 py-1 dark:border-white/10">
                <Calendar className="h-3.5 w-3.5 text-violet-500" />
                Completion Date
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 px-3 py-1 dark:border-white/10">
                <Eye className="h-3.5 w-3.5 text-blue-500" />
                View Certificate Modal
              </span>
            </div>
          </motion.div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
              >
                <div className="relative aspect-[7/5] overflow-hidden border-b border-slate-200/70 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {cert.category && (
                    <span className="mb-2 inline-block w-fit rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                      {cert.category}
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  {cert.description && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {cert.description}
                    </p>
                  )}
                  <div className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 text-violet-500" />
                      <span>{cert.organization}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-blue-500" />
                      <span>{cert.date}</span>
                    </div>
                    {cert.credentialId && (
                      <div className="flex items-center gap-2 font-mono">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                        <span>ID: {cert.credentialId}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-slate-200/70 pt-4 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Certificate</span>
                    </button>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200/80 text-slate-600 transition hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:text-slate-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-3xl rounded-3xl p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <h3
                id="cert-modal-title"
                className="pr-10 text-xl font-bold text-slate-900 dark:text-white"
              >
                {selectedCert.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {selectedCert.organization} • {selectedCert.date}
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/70 dark:border-white/10">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[65vh] w-full object-contain bg-slate-950"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
