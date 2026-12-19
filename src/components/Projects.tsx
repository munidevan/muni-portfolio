import { ExternalLink, FolderGit2, Link2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PROJECTS } from '../data/content'
import { useReveal } from '../hooks/useReveal'

const CATEGORY_STYLES: Record<string, string> = {
  AI: 'border-accent-400/40 bg-accent-500/10 text-accent-300',
  'AI / E-Commerce': 'border-sky-400/40 bg-sky-500/10 text-sky-300',
  'Full Stack': 'border-blue-400/40 bg-blue-500/10 text-blue-300',
  Web: 'border-cyan-400/40 bg-cyan-500/10 text-cyan-300',
}

function ProjectLink({
  href,
  icon: Icon,
  label,
}: {
  href: string
  icon: typeof ExternalLink
  label: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-ink-600 bg-ink-800/70 px-3.5 py-1.5 text-xs text-slate-300 transition-all duration-300 hover:border-accent-400/60 hover:text-accent-300"
    >
      <Icon size={13} />
      {label}
    </a>
  )
}

export default function Projects() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="Projects" title="Things I've built" />

        <div ref={ref} className="reveal mt-12 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="card group relative flex flex-col overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-500/40 hover:shadow-2xl hover:shadow-accent-500/10"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] ${CATEGORY_STYLES[project.category] ?? CATEGORY_STYLES.AI}`}
                  >
                    {project.category}
                  </span>
                </div>

                <p className="mt-3 flex-1 leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-ink-600 bg-ink-800/80 px-3 py-1 font-mono text-xs text-slate-300 transition-colors duration-300 group-hover:border-accent-500/40 group-hover:text-accent-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/5 pt-5">
                  {project.github ? (
                    <ProjectLink href={project.github} icon={FolderGit2} label="GitHub" />
                  ) : (
                    <span className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-ink-700 bg-ink-800/40 px-3.5 py-1.5 text-xs text-slate-500">
                      <Link2 size={13} />
                      GitHub — coming soon
                    </span>
                  )}
                  {project.demo ? (
                    <ProjectLink href={project.demo} icon={ExternalLink} label="Live demo" />
                  ) : (
                    <span className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-ink-700 bg-ink-800/40 px-3.5 py-1.5 text-xs text-slate-500">
                      <Link2 size={13} />
                      Live demo — coming soon
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Links will appear as each project goes public — nothing here is fake or auto-generated.
        </p>
      </div>
    </section>
  )
}
