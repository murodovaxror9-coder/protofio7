import { SectionShell } from '../components/ui/SectionHeading'
import { CurrentlyLearning } from './CurrentlyLearning'
import { techStack } from '../data/techStack'
import { useT } from '../hooks/useT'

export function TechStack() {
  const t = useT()

  return (
    <SectionShell id="tech" title={t('tech.title')}>
      <dl className="border-b border-line">
        {techStack.map((group) => (
          <div key={group.id} className="grid gap-3 border-t border-line py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="font-semibold">{t(group.titleKey)}</dt>
            <dd className="m-0">
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-[4px] border border-line bg-surface px-2.5 py-1 text-[0.9rem]">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <CurrentlyLearning />
    </SectionShell>
  )
}
