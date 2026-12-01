import type { ReactNode } from 'react'

export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide ${className}`}
      style={{
        borderColor: 'color-mix(in srgb, var(--accent) 35%, var(--line))',
        background: 'color-mix(in srgb, var(--accent) 12%, transparent)',
        color: 'var(--accent)',
      }}
    >
      {children}
    </span>
  )
}
