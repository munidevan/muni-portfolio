import SectionHeading from './SectionHeading'
import { SKILLS } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export default function Skills() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-accent-600/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="Skills" title="Tools I build with" />

        <div ref={ref} className="reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SKILLS.map((skill, index) => (
            <div
              key={skill.name}
              className="card group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-500/40 hover:shadow-xl hover:shadow-accent-500/10"
              style={{ transitionDelay: `${(index % 5) * 40}ms` }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-semibold text-white">{skill.name}</h3>
                  <span className="font-mono text-xs text-accent-400">{skill.level}%</span>
                </div>
                <p className="mt-2 min-h-[2.5rem] text-xs leading-relaxed text-slate-500">
                  {skill.note}
                </p>
                <div
                  role="progressbar"
                  aria-label={skill.name}
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-700"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-600 to-accent-300 transition-[width] duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
