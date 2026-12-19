import { useEffect, useState } from 'react'

export default function Preloader() {
  const [done, setDone] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 18 + 8
        if (next >= 100) {
          clearInterval(timer)
          return 100
        }
        return next
      })
    }, 130)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (progress < 100) return
    const t = setTimeout(() => setDone(true), 350)
    return () => clearTimeout(t)
  }, [progress])

  if (done) return null

  return (
    <div
      aria-hidden={progress >= 100}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950 transition-opacity duration-500 ${
        progress >= 100 ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <p className="font-display text-2xl font-bold tracking-tight text-white">
        muni<span className="text-accent-400">.</span>dev
      </p>
      <div className="mt-6 h-0.5 w-44 overflow-hidden rounded-full bg-ink-700">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-600 to-accent-400 transition-[width] duration-200 ease-out"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <p className="mt-3 font-mono text-xs text-slate-500">{Math.floor(Math.min(progress, 100))}%</p>
    </div>
  )
}
