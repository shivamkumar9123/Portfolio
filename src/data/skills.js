/**
 * Technical skills grouped by domain.
 * Icons map to Lucide React icon names rendered cleanly in Skills.jsx.
 */

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for algorithms, ML systems, and web apps',
    gradient: 'from-violet-500/20 to-indigo-500/20',
    borderAccent: 'group-hover:border-violet-500/40',
    skills: [
      { name: 'Python', icon: 'Terminal', level: 'Core AI/ML' },
      { name: 'C++', icon: 'Cpu', level: 'DSA & Systems' },
      { name: 'JavaScript', icon: 'Code2', level: 'Web & UI' },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    subtitle: 'Classical modeling, data wrangling, and visual analytics',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    borderAccent: 'group-hover:border-blue-500/40',
    skills: [
      { name: 'Scikit-learn', icon: 'Workflow', level: 'Modeling & Eval' },
      { name: 'Pandas', icon: 'Table2', level: 'DataFrames' },
      { name: 'NumPy', icon: 'Binary', level: 'Vector Math' },
      { name: 'Matplotlib', icon: 'LineChart', level: 'Visualization' },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    subtitle: 'Modern language intelligence, RAG pipelines, and generative systems',
    gradient: 'from-fuchsia-500/20 to-violet-500/20',
    borderAccent: 'group-hover:border-fuchsia-500/40',
    skills: [
      { name: 'NLP', icon: 'MessageSquareText', level: 'Text & Embeddings' },
      { name: 'LLM', icon: 'BrainCircuit', level: 'RAG & Prompting' },
      { name: 'Generative AI', icon: 'Sparkles', level: 'AI Assistants' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive, accessible, and interactive user interfaces',
    gradient: 'from-sky-500/20 to-blue-500/20',
    borderAccent: 'group-hover:border-sky-500/40',
    skills: [
      { name: 'HTML', icon: 'FileCode', level: 'Semantic Markup' },
      { name: 'CSS', icon: 'Palette', level: 'Modern Layouts' },
      { name: 'React.js', icon: 'Atom', level: 'SPA Architecture' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured relational storage and flexible document schemas',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    borderAccent: 'group-hover:border-emerald-500/40',
    skills: [
      { name: 'MongoDB', icon: 'Leaf', level: 'NoSQL Documents' },
      { name: 'MySQL', icon: 'Database', level: 'Relational SQL' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    subtitle: 'Version control, containerization, and daily developer workflow',
    gradient: 'from-indigo-500/20 to-purple-500/20',
    borderAccent: 'group-hover:border-indigo-500/40',
    skills: [
      { name: 'Git', icon: 'GitBranch', level: 'Version Control' },
      { name: 'GitHub', icon: 'Github', level: 'Collaboration' },
      { name: 'Docker', icon: 'Box', level: 'Containers' },
      { name: 'VS Code', icon: 'SquareCode', level: 'IDE & Debugging' },
    ],
  },
];
