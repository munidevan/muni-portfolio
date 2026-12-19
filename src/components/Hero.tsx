import { useEffect, useState } from 'react'
import { ChevronDown, FolderCode, Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/content'

function useTypewriter(words: readonly string[]) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex]
    const speed = deleting ? 40 : 85

    const timer = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1)
        setText(next)
        if (next === word) setTimeout(() => setDeleting(true), 1600)
      } else {
        const next = word.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDeleting(false)
          setWordIndex((i) => (i + 1) % words.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [text, deleting, wordIndex, words])

  return text
}

export default function Hero() {
  const typed = useTypewriter(PROFILE.roles)

  const socials = [
    { label: 'GitHub', href: PROFILE.github, icon: Github },
    { label: 'LinkedIn', href: PROFILE.linkedin, icon: Linkedin },
    { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail },
  ]

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      {/* Gradient lighting */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-accent-600/25 blur-[140px] animate-pulse-glow" />
        <div className="absolute right-[8%] top-1/3 h-72 w-72 rounded-full bg-accent-400/15 blur-[110px] animate-float-slow" />
        <div className="absolute bottom-[10%] left-[6%] h-64 w-64 rounded-full bg-accent-500/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(34,211,238,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.25) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 75%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1.5 font-mono text-sm text-accent-300 animate-fade-in"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
            </span>
            Open to internships &amp; opportunities
          </p>

          <h1
            className="font-display text-5xl font-bold leading-[1.08] text-white sm:text-6xl lg:text-7xl animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            Hi, I&apos;m
            <br />
            <span className="text-gradient">{PROFILE.name}</span>
          </h1>

          <p
            className="mt-5 flex min-h-[2rem] items-center justify-center font-mono text-lg text-slate-300 sm:text-2xl animate-fade-up"
            style={{ animationDelay: '0.35s' }}
            aria-label={PROFILE.roles.join(', ')}
          >
            <span aria-hidden className="mr-3 text-accent-400">&lt;/&gt;</span>
            <span>{typed}</span>
            <span aria-hidden className="ml-1 inline-block w-[2px] animate-caret bg-accent-400 text-transparent">
              |
            </span>
          </p>

          <p
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-400 animate-fade-up"
            style={{ animationDelay: '0.45s' }}
          >
            {PROFILE.intro}
          </p>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.55s' }}
          >
            <a href="#projects" className="btn-primary">
              <FolderCode size={18} />
              Explore Projects
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </div>

          <div
            className="mt-8 flex items-center justify-center gap-3 animate-fade-up"
            style={{ animationDelay: '0.65s' }}
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="rounded-full border border-ink-600 bg-ink-900/60 p-3 text-slate-400 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/60 hover:text-accent-400 hover:shadow-lg hover:shadow-accent-500/20"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-500 transition-colors hover:text-accent-400"
      >
        <ChevronDown size={26} className="animate-bounce" />
      </a>
    </section>
  )
}
