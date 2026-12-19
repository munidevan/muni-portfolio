import { Brain, Globe, Layers, PenTool } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { SERVICES } from '../data/content'
import { useReveal } from '../hooks/useReveal'

const ICONS = {
  globe: Globe,
  brain: Brain,
  pen: PenTool,
  layers: Layers,
} as const

export default function Services() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="Services" title="What I can do for you" />

        <div ref={ref} className="reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon]
            return (
              <div
                key={service.title}
                className="card group relative overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-500/40 hover:shadow-2xl hover:shadow-accent-500/10"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-400/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="mb-5 inline-flex rounded-xl bg-accent-500/10 p-3 text-accent-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-500/20">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
