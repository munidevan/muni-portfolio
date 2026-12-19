import { Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/content'

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
} as const

export default function Footer() {
  return (
    <footer className="border-t border-ink-700/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 sm:px-8 md:flex-row md:justify-between">
        <p className="font-display text-lg font-bold text-white">
          {PROFILE.firstName.toLowerCase()}
          <span className="text-accent-400">.</span>dev
        </p>

        <div className="flex items-center gap-3">
          {[
            { label: 'GitHub', href: PROFILE.github, icon: ICONS.github },
            { label: 'LinkedIn', href: PROFILE.linkedin, icon: ICONS.linkedin },
            { label: 'Email', href: `mailto:${PROFILE.email}`, icon: ICONS.mail },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="rounded-full border border-ink-600 p-2.5 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/60 hover:text-accent-400"
            >
              <s.icon size={18} />
            </a>
          ))}
        </div>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {PROFILE.name}. Built with care.
        </p>
      </div>
    </footer>
  )
}
