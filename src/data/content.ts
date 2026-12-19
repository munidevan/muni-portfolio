// ─────────────────────────────────────────────────────────────
// EDIT HERE — all personal details used across the site.
// Update the values below and the whole portfolio follows.
// Items marked TODO still need your real content.
// ─────────────────────────────────────────────────────────────

export const PROFILE = {
  name: 'Muni Devan',
  firstName: 'Muni',
  roles: ['Full Stack Developer', 'AI Developer'], // cycles in the hero typing animation
  location: 'Tamil Nadu, India',
  education: 'Computer Science and Engineering Student',
  // TODO: replace with your real email address
  email: 'your.email@example.com',
  github: 'https://github.com/munidevan',
  // TODO: replace with your real LinkedIn profile URL
  linkedin: 'https://www.linkedin.com/',
  intro:
    'I design and build intelligent web applications — combining solid full stack engineering with practical AI to ship products that feel effortless to use.',
} as const

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const

// Honest quick facts — no invented numbers.
export const FACTS = [
  { value: '10+', label: 'Technologies used' },
  { value: '4+', label: 'AI projects built' },
  { value: 'CSE', label: 'Undergraduate' },
  { value: 'Open to', label: 'Opportunities' },
] as const

export interface Skill {
  name: string
  level: number
  note: string
}

// "Level" reflects self-assessed comfort — adjust freely.
export const SKILLS: Skill[] = [
  { name: 'Python', level: 90, note: 'Primary language for AI & backend' },
  { name: 'JavaScript', level: 85, note: 'Dynamic web experiences' },
  { name: 'React', level: 86, note: 'Component-driven interfaces' },
  { name: 'HTML', level: 95, note: 'Semantic, accessible markup' },
  { name: 'CSS', level: 90, note: 'Layouts, animation, design systems' },
  { name: 'FastAPI', level: 82, note: 'High-performance Python APIs' },
  { name: 'SQL', level: 84, note: 'Data modeling & queries' },
  { name: 'AI / Agentic AI', level: 80, note: 'LLM apps & autonomous agents' },
  { name: 'UI/UX Design', level: 78, note: 'Wireframes to polished UI' },
  { name: 'Git & GitHub', level: 88, note: 'Version control & collaboration' },
]

// ─────────────────────────────────────────────────────────────
// PROJECTS — your real projects. GitHub / Live links are
// placeholders: replace `null` with your URL string once each
// project is public. The cards render "Coming soon" meanwhile.
// ─────────────────────────────────────────────────────────────
export interface Project {
  title: string
  category: 'AI' | 'Full Stack' | 'Web' | 'AI / E-Commerce'
  description: string
  tags: string[]
  github: string | null
  demo: string | null
}

export const PROJECTS: Project[] = [
  {
    title: 'NATIVO',
    category: 'AI',
    description:
      'AI-powered platform for discovering cultural experiences — surfacing local traditions, events, and places through intelligent recommendations.',
    tags: ['Python', 'FastAPI', 'React', 'LLM APIs'],
    github: null, // TODO: add GitHub repo URL
    demo: null, // TODO: add live demo URL when deployed
  },
  {
    title: 'BASHA',
    category: 'AI',
    description:
      'Personal AI assistant that understands natural language, answers questions, and helps automate everyday tasks in a conversational interface.',
    tags: ['Python', 'Agentic AI', 'LLM APIs'],
    github: null,
    demo: null,
  },
  {
    title: 'ShopBot',
    category: 'AI / E-Commerce',
    description:
      'AI e-commerce assistant that guides shoppers to the right products, answers catalog questions, and streamlines the buying journey.',
    tags: ['React', 'FastAPI', 'SQL', 'AI'],
    github: null,
    demo: null,
  },
  {
    title: 'AI Resume Analyzer',
    category: 'AI',
    description:
      'Tool that reviews resumes against roles using AI — highlighting strengths, gaps, and concrete suggestions to improve fit.',
    tags: ['Python', 'AI', 'React'],
    github: null,
    demo: null,
  },
]

// ─────────────────────────────────────────────────────────────
// JOURNEY — education & learning timeline. Edit with your real
// milestones; add more objects to extend the timeline.
// ─────────────────────────────────────────────────────────────
export interface JourneyEntry {
  title: string
  place: string
  period: string
  detail: string
}

export const JOURNEY: JourneyEntry[] = [
  {
    title: 'B.E. Computer Science and Engineering',
    place: 'Your College / University Name', // TODO: your institution
    period: 'Ongoing',
    detail:
      'Studying the core of computing — data structures, algorithms, databases, and systems — while building real AI and web projects on the side.',
  },
  {
    title: 'Full Stack Development',
    place: 'Self-directed learning & projects',
    period: 'Ongoing',
    detail:
      'Building end-to-end web applications with Python, FastAPI, React, and SQL — from database design to deployed interfaces.',
  },
  {
    title: 'AI & Agentic AI Development',
    place: 'Self-directed learning & projects',
    period: 'Ongoing',
    detail:
      'Exploring LLM application development and autonomous agents — shipping tools like NATIVO, BASHA, and ShopBot to learn by building.',
  },
]

export interface Service {
  icon: 'globe' | 'brain' | 'pen' | 'layers'
  title: string
  description: string
}

export const SERVICES: Service[] = [
  {
    icon: 'globe',
    title: 'Web Development',
    description: 'Fast, responsive, accessible websites and web apps — from landing pages to full products.',
  },
  {
    icon: 'brain',
    title: 'AI Integration',
    description: 'Adding LLM-powered features to your product: assistants, recommenders, and smart automations.',
  },
  {
    icon: 'pen',
    title: 'UI/UX Design',
    description: 'Clean, intuitive interfaces designed with hierarchy, motion, and the user in mind.',
  },
  {
    icon: 'layers',
    title: 'Application Development',
    description: 'End-to-end application builds — APIs, databases, and frontend working as one system.',
  },
]

export const INTERESTS = [
  'Artificial Intelligence',
  'Full Stack Development',
  'UI/UX Design',
  'Open Source',
  'Emerging Tech',
] as const
