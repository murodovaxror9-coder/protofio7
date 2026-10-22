import type { ReactNode } from 'react'

interface SectionHeadingProps {
  title: string
  id?: string
}

export function SectionHeading({ title, id }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-4">
      <h2 id={id} className="display text-2xl sm:text-[1.75rem]">
        {title}
      </h2>
    </div>
  )
}

/** Bo'lim qolipi: markazlashgan yagona ustun, sarlavha ustida chiziq bilan. */
export function SectionShell({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading id={`${id}-title`} title={title} />
        {children}
      </div>
    </section>
  )
}
