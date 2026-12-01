import type { HTMLAttributes, ReactNode } from 'react'
import { useRef, type MouseEvent } from 'react'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hover?: boolean
}

export function GlassCard({ children, hover = true, className = '', onMouseMove, ...props }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (el) {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    onMouseMove?.(e)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`glass glow-border spotlight-card rounded-2xl p-6 ${
        hover ? 'transition-transform duration-300 hover:-translate-y-1.5' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
