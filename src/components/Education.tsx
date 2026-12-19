import { Milestone } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { JOURNEY } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export default function Education() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-accent-600/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="Experience & Education" title="My journey so far" />

        <div
          ref={ref}
          className="reveal relative mt-12 space-y-8 before:absolute before:bottom-2 before:left-4 before:top-2 before:w-px before:bg-gradient-to-b before:from-accent-400/60 before:via-ink-600 before:to-transparent sm:before:left-5"
        >
          {JOURNEY.map((entry) => (
            <div key={entry.title} className="relative pl-12 sm:pl-16">
              <span
                aria-hidden
                className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border border-accent-500/40 bg-ink-900 text-accent-400 shadow-lg shadow-accent-500/10 sm:h-11 sm:w-11"
              >
                <Milestone size={18} />
              </span>

              <div className="card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-white">{entry.title}</h3>
                  <span className="rounded-full border border-accent-500/30 bg-accent-500/10 px-3 py-1 font-mono text-xs text-accent-300">
                    {entry.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-slate-300">{entry.place}</p>
                <p className="mt-4 leading-relaxed text-slate-400">{entry.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
