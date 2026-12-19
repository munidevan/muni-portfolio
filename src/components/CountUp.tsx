import { useEffect, useRef, useState } from 'react'

function parseValue(value: string): { prefix: string; target: number | null; suffix: string } {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/)
  if (!match) return { prefix: '', target: null, suffix: '' }
  return { prefix: match[1], target: parseInt(match[2], 10), suffix: match[3] }
}

export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const { prefix, target, suffix } = parseValue(value)
  const [display, setDisplay] = useState(target === null ? value : `${prefix}0${suffix}`)

  useEffect(() => {
    if (target === null) return
    const node = ref.current
    if (!node) return

    let raf = 0
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        observer.disconnect()
        const duration = 1400
        const start = performance.now()
        const step = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 3)
          setDisplay(`${prefix}${Math.round(eased * target)}${suffix}`)
          if (t < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, prefix, suffix])

  return <span ref={ref}>{display}</span>
}
