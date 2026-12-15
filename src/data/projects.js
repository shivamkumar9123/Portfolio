import resumePreview from '../assets/project-resume-ai.svg';
import fraudPreview from '../assets/project-fraudring-ai.svg';
import mediPreview from '../assets/project-medipredict-ai.svg';

/**
 * Project Showcase data.
 * Replace githubUrl, liveUrl, and image fields with your actual repository URLs,
 * deployed live demos, and screenshots when ready.
 */
export const PROJECT_CATEGORIES = ['All', 'AI', 'Machine Learning', 'Web Development'];

export const PROJECTS = [
  {
    id: 'ai-resume-screening',
    title: 'AI Resume Screening & Job Matching System',
    subtitle: 'NLP Skill Extraction & Compatibility Scoring Platform',
    categories: ['AI', 'Machine Learning', 'Web Development'],
    image: resumePreview,
    imageAlt: 'AI Resume Screening & Job Matching System dashboard preview',
    shortDescription:
      'An intelligent resume analysis platform that extracts candidate skills, evaluates job compatibility, calculates resume scores, and provides job-matching insights.',
    fullDescription:
      'Built to streamline candidate screening and career readiness analysis, this platform parses unstructured resumes, identifies technical and domain skills, compares candidate profiles against target job descriptions, and outputs a transparent compatibility score with actionable improvement insights.',
    highlights: [
      'Automated skill extraction and structured resume parsing pipeline.',
      'Job description compatibility scoring with gap-analysis insights.',
      'Clean interactive dashboard for reviewing matched vs. missing competencies.',
    ],
    techStack: ['Python', 'NLP', 'Scikit-learn', 'Pandas', 'React.js', 'REST API'],
    githubUrl: 'https://github.com/shivamkumar9123/ai-resume-analyzer',
    liveUrl: 'https://your-demo-url.example.com/resume-ai', // Editable placeholder
    urlsArePlaceholders: true,
    accent: 'from-violet-500 to-indigo-500',
  },
  {
    id: 'fraudring-ai',
    title: 'FraudRing AI – Payment Fraud Detection',
    subtitle: 'Anomaly & Suspicious Transaction Intelligence',
    categories: ['AI', 'Machine Learning'],
    image: fraudPreview,
    imageAlt: 'FraudRing AI Payment Fraud Detection interface preview',
    shortDescription:
      'An AI-powered financial fraud detection application designed to identify suspicious transactions and analyze fraudulent patterns.',
    fullDescription:
      'FraudRing AI focuses on real-time risk assessment for payment streams. It applies machine learning classification and anomaly-detection techniques to surface high-risk transaction behavior, highlight anomalous patterns, and assist analysts in investigating potential fraud rings.',
    highlights: [
      'Supervised and anomaly-based scoring for suspicious payment events.',
      'Pattern exploration view highlighting anomalous transaction clusters.',
      'Modular Python preprocessing and inference workflow ready for API serving.',
    ],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/shivamkumar9123/fraudring-ai', // Editable placeholder
    liveUrl: 'https://your-demo-url.example.com/fraudring-ai', // Editable placeholder
    urlsArePlaceholders: true,
    accent: 'from-blue-500 to-violet-500',
  },
  {
    id: 'medipredict-ai',
    title: 'MediPredict AI – Predictive Healthcare System',
    subtitle: 'Clinical Risk Analysis & Predictive Modeling',
    categories: ['Machine Learning', 'Web Development'],
    image: mediPreview,
    imageAlt: 'MediPredict AI Predictive Healthcare System preview',
    shortDescription:
      'An AI-based predictive healthcare platform designed to analyze health-related information and generate predictive insights.',
    fullDescription:
      'MediPredict AI applies machine learning models to structured health indicators to deliver early predictive risk assessments and interpretable summaries. Designed with an accessible web interface so users can enter clinical features and inspect model-driven insights clearly.',
    highlights: [
      'Structured health feature validation and preprocessing pipeline.',
      'Machine learning risk prediction with clear visual indicators.',
      'Responsive web frontend tailored for clarity and fast input.',
    ],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'React.js', 'Tailwind CSS'],
    githubUrl: 'https://github.com/shivamkumar9123/AI-Based-Predictive-Healthcare',
    liveUrl: 'https://your-demo-url.example.com/medipredict-ai', // Editable placeholder
    urlsArePlaceholders: true,
    accent: 'from-cyan-500 to-blue-500',
  },
];
