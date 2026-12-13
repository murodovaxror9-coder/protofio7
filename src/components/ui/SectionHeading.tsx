import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  title: string
  id?: string
  index?: string
  subtitle?: string
}

export function SectionHeading({ title, id, index, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12">
      <div className="flex items-center gap-3">
        {index && (
          <span className="mono text-sm font-semibold text-gradient">{index}</span>
        )}
        <span className="h-px flex-1 max-w-16 bg-gradient-to-r from-accent-1 via-accent-2 to-transparent" />
        {subtitle && <span className="text-sm font-medium uppercase tracking-[0.15em] text-muted">{subtitle}</span>}
      </div>
      <h2 id={id} className="display mt-3 text-3xl sm:text-[2.25rem]">
        {title}
      </h2>
    </Reveal>
  )
}

/** Bo'lim qolipi: markazlashgan yagona ustun, raqamlangan sarlavha bilan. */
export function SectionShell({
  id,
  title,
  index,
  subtitle,
  children,
}: {
  id: string
  title: string
  index?: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading id={`${id}-title`} title={title} index={index} subtitle={subtitle} />
        {children}
      </div>
    </section>
  )
}
