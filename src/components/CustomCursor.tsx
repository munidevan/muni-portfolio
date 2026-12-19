import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const desktop = window.matchMedia('(min-width: 1024px)').matches
    if (!fine || !desktop) return
    setEnabled(true)
    document.documentElement.classList.add('cursor-none-desktop')

    const pos = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let raf = 0

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`
      }
      const target = e.target as HTMLElement | null
      setHovering(Boolean(target?.closest('a, button, [role="button"], input, textarea')))
    }

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.16
      ring.y += (pos.y - ring.y) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('cursor-none-desktop')
    }
  }, [])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={dotRef}
        className="absolute -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent-400"
        style={{ transition: 'opacity 0.2s' }}
      />
      <div
        ref={ringRef}
        className={`absolute rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ${
          hovering
            ? '-ml-5 -mt-5 h-10 w-10 border-accent-400/90 bg-accent-400/10'
            : '-ml-4 -mt-4 h-8 w-8 border-accent-400/50'
        }`}
      />
    </div>
  )
}
