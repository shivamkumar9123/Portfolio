# Shivam Kumar – AI/ML Developer Portfolio

A modern, responsive personal portfolio built with React.js, Vite, Tailwind CSS, Framer Motion, Lucide React, EmailJS, and the GitHub REST API.

## Quick Start

```bash
npm install
npm run dev
```

## Customization Guide

- **Profile, Experience, Education, Certifications & Coding Links**: Edit `src/data/profile.js`.
- **Projects**: Edit `src/data/projects.js` to add real GitHub repository links, live demo URLs, and screenshots.
- **Skills**: Edit `src/data/skills.js`.
- **Resume PDF**: Replace `public/resume.pdf` with your final resume PDF.
- **EmailJS Contact Form**: Copy `.env.example` to `.env` and fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` (or edit `EMAILJS_CONFIG` in `src/data/profile.js`).
- **GitHub API**: Set `PROFILE.social.github.username` in `src/data/profile.js` to automatically fetch your public GitHub profile metrics and latest repositories.

## Production Build & Vercel Deployment

```bash
npm run build
```

Deploy the repository directly on Vercel with Vite auto-detected (`Build Command: npm run build`, `Output Directory: dist`).
