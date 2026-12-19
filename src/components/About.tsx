import { Brain, Code2, PenTool, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { FACTS, INTERESTS, PROFILE } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import CountUp from './CountUp'

const FOCUS_AREAS = [
  {
    icon: Brain,
    title: 'AI Development',
    text: 'Building LLM-powered tools and agentic systems that solve real problems.',
  },
  {
    icon: Code2,
    title: 'Full Stack Development',
    text: 'End-to-end web apps — React frontends on FastAPI and SQL backends.',
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    text: 'Designing interfaces that are clean, intuitive, and enjoyable to use.',
  },
]

export default function About() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="About me" title="Who I am" />

        <div ref={ref} className="reveal mt-12 grid gap-4 lg:grid-cols-3">
          {/* Intro — wide cell */}
          <div className="card p-7 lg:col-span-2">
            <h3 className="font-display text-2xl font-semibold text-white">
              A developer driven by curiosity
            </h3>
            <div className="mt-4 space-y-4 leading-relaxed text-slate-400">
              <p>
                I&apos;m {PROFILE.name}, a full stack and AI developer based in{' '}
                {PROFILE.location}. I&apos;m currently pursuing my degree in{' '}
                {PROFILE.education.toLowerCase()}, and I spend my time outside class building
                real products with modern tools.
              </p>
              <p>
                My work sits at the intersection of {INTERESTS[0].toLowerCase()},{' '}
                {INTERESTS[1].toLowerCase()}, and {INTERESTS[2].toLowerCase()} — I love taking an
                idea from a rough sketch to a polished, working application.
              </p>
              <p>
                Right now I&apos;m open to internships, freelance work, and collaborations where
                I can contribute, learn from experienced engineers, and keep sharpening my craft.
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {INTERESTS.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-accent-500/25 bg-accent-500/10 px-3 py-1 text-xs text-accent-300"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          {/* Focus areas — stacked cells */}
          <div className="grid gap-4">
            {FOCUS_AREAS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="card group flex items-start gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40"
              >
                <div className="inline-flex shrink-0 rounded-xl bg-accent-500/10 p-3 text-accent-400 transition-colors duration-300 group-hover:bg-accent-500/20">
                  <Icon size={20} />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white">{title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats — full-width bento row */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-3">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="card group relative overflow-hidden p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40"
              >
                <Sparkles
                  aria-hidden
                  size={60}
                  className="absolute -right-3 -top-3 text-accent-500/10 transition-all duration-500 group-hover:rotate-12 group-hover:text-accent-500/20"
                />
                <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <CountUp value={fact.value} />
                </dd>
                <dt className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm">
                  {fact.label}
                </dt>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
