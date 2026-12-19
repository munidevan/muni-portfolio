import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Github, Loader2, Linkedin, Mail, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PROFILE } from '../data/content'
import { supabase } from '../lib/supabase'
import { useReveal } from '../hooks/useReveal'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const INITIAL = { name: '', email: '', message: '' }

export default function Contact() {
  const ref = useReveal<HTMLDivElement>()
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState<Status>('idle')

  const update = (field: keyof typeof INITIAL) => (value: string) =>
    setForm((f) => ({ ...f, [field]: value }))

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    })

    if (error) {
      setStatus('error')
      return
    }
    setForm(INITIAL)
    setStatus('sent')
  }

  const fieldClass =
    'w-full rounded-xl border border-ink-600 bg-ink-850 px-4 py-3 text-slate-200 placeholder:text-slate-500 transition-colors duration-200 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-500/30'

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-accent-600/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="Contact" title="Let's build something together" />

        <div ref={ref} className="reveal mt-12 grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <p className="text-lg leading-relaxed text-slate-400">
              Have a project in mind, an internship opportunity, or just want to say hello? My
              inbox is always open — I&apos;ll get back to you as soon as I can.
            </p>
            <div className="card p-6">
              <p className="font-mono text-sm uppercase tracking-widest text-accent-400">
                Reach me directly
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 block font-display text-lg font-semibold text-white transition-colors hover:text-accent-300"
              >
                {PROFILE.email}
              </a>
              <p className="mt-4 text-sm text-slate-500">
                Based in {PROFILE.location} · Open to remote work
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-white/5 pt-5">
                {[
                  { label: 'GitHub', href: PROFILE.github, icon: Github },
                  { label: 'LinkedIn', href: PROFILE.linkedin, icon: Linkedin },
                  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="rounded-full border border-ink-600 p-2.5 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/60 hover:text-accent-400"
                  >
                    <s.icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="card space-y-5 p-7 lg:col-span-3" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  maxLength={120}
                  value={form.name}
                  onChange={(e) => update('name')(e.target.value)}
                  placeholder="Jane Smith"
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  maxLength={200}
                  value={form.email}
                  onChange={(e) => update('email')(e.target.value)}
                  placeholder="jane@example.com"
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                maxLength={5000}
                value={form.message}
                onChange={(e) => update('message')(e.target.value)}
                placeholder="Tell me about your project..."
                className={`${fieldClass} resize-none`}
              />
            </div>

            {status === 'sent' && (
              <p
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
              >
                <CheckCircle2 size={18} />
                Thanks for reaching out — your message is on its way. I&apos;ll reply soon!
              </p>
            )}
            {status === 'error' && (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                <AlertCircle size={18} />
                Something went wrong sending your message. Please try again in a moment.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
