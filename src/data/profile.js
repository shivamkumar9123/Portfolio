/**
 * Central editable portfolio configuration for Shivam Kumar.
 * Update placeholder values (URLs, institution details, EmailJS keys, etc.)
 * before deploying to production.
 */

export const PROFILE = {
  name: 'Shivam Kumar',
  initials: 'SK',
  title: 'AI/ML Developer | Machine Learning Engineer | Python Developer',
  headline: 'Building Intelligent Solutions with Artificial Intelligence and Machine Learning.',
  typingRoles: [
    'AI/ML Developer',
    'Machine Learning Engineer',
    'Python Developer',
    'LLM & RAG Builder',
  ],
  heroIntro:
    'Designing data-driven models, retrieval-augmented AI assistants, and full-stack intelligent systems with clarity, precision, and production discipline.',
  aboutSummary:
    'I am a Third-Year B.Tech student and aspiring AI/ML Engineer passionate about turning complex data and modern foundation models into reliable, human-centered software.',
  aboutParagraphs: [
    'My work focuses on bridging machine learning research with practical software engineering—building end-to-end pipelines spanning data preprocessing, predictive modeling, Natural Language Processing, and Generative AI.',
    'From crafting Retrieval-Augmented Generation (RAG) assistants powered by Large Language Models to engineering anomaly-detection and healthcare prediction systems, I enjoy solving challenging problems with clean Python, modular architectures, and thoughtful user interfaces.',
  ],
  focusAreas: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Large Language Models',
    'Natural Language Processing',
    'Data Science',
    'Problem Solving',
  ],
  location: 'Indore, India',
  availability: 'Open to AI/ML & SWE Internships',
  email: 'shivamkumarmehta9123@gmail.com',
  resumeUrl: '/resume.pdf',
  profileImage: null, // Optional: import a photo and set it here, or keep null to show the monogram/avatar graphic
  social: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/shivamkumar9123',
      username: 'shivamkumar9123',
      isPlaceholder: false,
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shivamkumar9123/',
      isPlaceholder: false,
    },
  },
};

export const EXPERIENCE = [
  {
    id: 'uptoskills-ml-intern',
    role: 'Artificial Intelligence and Machine Learning Intern',
    company: 'Uptoskills',
    duration: '6th July – 6th September', // Add year if desired (e.g. '6th July 2026 – 6th September 2026')
    location: 'Remote',
    type: 'Internship',
    description:
      'Worked on Artificial Intelligence and Machine Learning concepts—including data preprocessing, model development, and predictive analytics—gaining hands-on experience in Python, ML algorithms, and real-world AI applications.',
    responsibilities: [
      'Worked on Natural Language Processing (NLP) techniques and text-based AI applications.',
      'Contributed to HireGen AI, focusing on AI-powered automation and intelligent workflows.',
      'Developed Python-based solutions for machine learning tasks.',
      'Implemented ML algorithms using Scikit-learn for model training, evaluation, and prediction.',
      'Performed data preprocessing, feature engineering, and exploratory data analysis.',
      'Applied AI/ML concepts to develop practical, real-world solutions.',
    ],
    technologies: [
      'Python',
      'Scikit-learn',
      'ML Algorithms',
      'Natural Language Processing (NLP)',
      'Text Processing',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'HireGen AI',
      'AI-powered Workflow Automation',
      'Jupyter Notebook',
      'Google Colab',
      'VS Code',
      'Git',
      'GitHub',
    ],
    techGroups: [
      { category: 'Programming', items: ['Python'] },
      { category: 'Machine Learning', items: ['Scikit-learn', 'ML Algorithms'] },
      { category: 'AI & NLP', items: ['Natural Language Processing (NLP)', 'Text Processing'] },
      { category: 'Data Analysis', items: ['Pandas', 'NumPy'] },
      { category: 'Data Visualization', items: ['Matplotlib', 'Seaborn'] },
      { category: 'Automation', items: ['HireGen AI', 'AI-powered Workflow Automation'] },
      { category: 'Development Tools', items: ['Jupyter Notebook', 'Google Colab', 'VS Code'] },
      { category: 'Version Control', items: ['Git', 'GitHub'] },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Artificial Intelligence and Machine Learning',
    institution: 'Sage University, Indore',
    yearStatus: 'Third Year (Current)',
    graduationYear: '2024 – 2028',
    grade: '[CGPA / Percentage — Optional & Editable]',
    coursework: [
      'Artificial Intelligence (AI)',
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing (NLP)',
      'Data Structures and Algorithms (DSA)',
      'Python Programming',
      'Database Management Systems (DBMS)',
      'Statistics and Probability',
      'Data Science and Data Analytics',
      'Object-Oriented Programming (OOP)',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

/**
 * Add your verified certificates here.
 * Place certificate images in /public/certificates/ and link them below.
 * Left empty by default so no fake certificates are displayed.
 */
export const CERTIFICATIONS = [
  {
    id: 'alta-builder-30-champion',
    title: 'ALTA Builder 30 Champion',
    organization: 'ALTA School of Technology',
    date: '1 December 2026',
    credentialId: 'ALTA-B30-26-0019',
    description:
      'Awarded for designing, building, and shipping FraudRing AI, an explainable graph analytics and machine learning platform for detecting coordinated payment fraud networks.',
    image: '/certificates/alta-builder-30-champion.png',
    credentialUrl: '/certificates/alta-builder-30-champion.pdf',
    category: 'AI / Full-Stack Product',
  },
];

export const CODING_PROFILES = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@shivamkumar9123',
    url: 'https://github.com/shivamkumar9123',
    tagline: 'Open-source AI/ML projects, experiments, and full-stack repositories.',
    accent: 'from-violet-500 to-indigo-500',
    isPlaceholder: false,
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: '@shivamkumar9123',
    url: 'https://leetcode.com/u/shivamkumar9123/',
    tagline: 'Data structures, algorithms, dynamic programming, and interview problem solving.',
    accent: 'from-amber-500 to-orange-500',
    isPlaceholder: false,
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: '@shivamkumarmehta9123',
    url: 'https://codeforces.com/profile/shivamkumarmehta9123',
    tagline: 'Competitive programming contests, algorithmic speed, and mathematical reasoning.',
    accent: 'from-blue-500 to-cyan-500',
    isPlaceholder: false,
  },
];

/**
 * EmailJS configuration.
 * Create a free account at https://www.emailjs.com/, set up a Service and Template,
 * and replace these placeholders (or supply VITE_EMAILJS_* env vars in .env).
 */
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_EMAILJS_SERVICE_ID',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_EMAILJS_TEMPLATE_ID',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_EMAILJS_PUBLIC_KEY',
};
