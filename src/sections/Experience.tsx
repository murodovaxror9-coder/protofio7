import { SectionShell } from '../components/ui/SectionHeading'
import { experience } from '../data/experience'
import { useT } from '../hooks/useT'

export function Experience() {
  const t = useT()

  return (
    <SectionShell id="experience" title={t('experience.title')}>
      <ol className="relative ml-2 border-l border-line">
        {experience.map((item) => (
          <li key={item.id} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border-2 border-accent bg-paper" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">{t(item.titleKey)}</h3>
              <span className="text-[0.9rem] text-muted">{t(item.periodKey)}</span>
            </div>
            <p className="mt-0.5 font-medium text-accent">{item.place}</p>
            <p className="mt-3 max-w-[62ch] text-muted">{t(item.descriptionKey)}</p>
          </li>
        ))}
      </ol>
    </SectionShell>
  )
}
