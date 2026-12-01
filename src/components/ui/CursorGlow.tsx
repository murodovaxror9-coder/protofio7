import { useEffect, useRef, useState } from 'react'

/** Faqat sichqonchali (fine pointer) qurilmalarda ko'rinadigan, kursorga ergashuvchi yorug'lik nuqtasi. */
export function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null)
  const haloRef = useRef<HTMLDivElement>(null)
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return fine && !reduced
  })

  useEffect(() => {
    if (!enabled) return

    let halo = { x: 0, y: 0 }
    let raf: number

    const onMove = (e: PointerEvent) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      }
      halo.x = e.clientX
      halo.y = e.clientY
    }

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      const interactive = target.closest('a, button, input, textarea, [role="button"]')
      haloRef.current?.classList.toggle('scale-150', !!interactive)
    }

    const tick = () => {
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${halo.x}px, ${halo.y}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden sm:block" aria-hidden="true">
      <div
        ref={haloRef}
        className="absolute left-0 top-0 h-16 w-16 rounded-full opacity-60 transition-transform duration-300 ease-out"
        style={{
          background: 'radial-gradient(circle, color-mix(in srgb, var(--accent) 35%, transparent), transparent 70%)',
          filter: 'blur(4px)',
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full"
        style={{ background: 'var(--accent)' }}
      />
    </div>
  )
}
