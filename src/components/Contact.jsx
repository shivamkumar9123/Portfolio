import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { EMAILJS_CONFIG, PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

function isEmailJsConfigured() {
  const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;
  return (
    serviceId &&
    templateId &&
    publicKey &&
    !serviceId.startsWith('YOUR_') &&
    !templateId.startsWith('YOUR_') &&
    !publicKey.startsWith('YOUR_')
  );
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle' && status.type !== 'loading') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    if (!isEmailJsConfigured()) {
      setStatus({
        type: 'error',
        message:
          'EmailJS keys are still placeholders. Configure VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY (or update src/data/profile.js) to enable live delivery.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your message...' });
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_name: PROFILE.name,
        },
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
      setForm(INITIAL_FORM);
      setErrors({});
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err?.text ||
          'Something went wrong while sending via EmailJS. Please verify your EmailJS template settings or try again later.',
      });
    }
  };

  const isLoading = status.type === 'loading';

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            08 / Contact
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Let&apos;s Build Something Intelligent Together
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Open to AI/ML internship and technical collaboration.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Recruiter &amp; Collaboration Friendly</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                Direct Contact Details
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Send a message using the EmailJS-powered contact form or reach out directly via email.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-semibold text-slate-900 hover:text-violet-600 dark:text-white dark:hover:text-violet-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={PROFILE.social.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:text-blue-300"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.social.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200/70 bg-slate-100/60 p-4 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Availability:
              </strong>{' '}
              {PROFILE.availability} — feel free to reach out for AI/ML internships, project collaborations, or engineering opportunities.
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500"
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Internship opportunity, AI/ML project, or collaboration"
                  className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500"
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Share details about the role, project, or question..."
                  className="mt-2 w-full resize-y rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500"
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium ${
                    status.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : status.type === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      : 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                  }`}
                >
                  {status.type === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
                  {status.type === 'error' && <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                  {status.type === 'loading' && (
                    <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 sm:w-auto"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
