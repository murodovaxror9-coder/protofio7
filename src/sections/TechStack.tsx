import { Reveal } from '../components/ui/Reveal'
import { SectionShell } from '../components/ui/SectionHeading'
import { techStack } from '../data/techStack'
import { useT } from '../hooks/useT'
import { CurrentlyLearning } from './CurrentlyLearning'

export function TechStack() {
  const t = useT()

  return (
    <SectionShell id="tech" title={t('tech.title')} index="03" subtitle={t('tech.subtitle')}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((group, gi) => (
          <Reveal key={group.id} delay={gi * 0.08}>
            <div className="glass spotlight-card h-full rounded-xl p-5 transition-transform hover:-translate-y-1">
              <h3 className="display text-base">{t(group.titleKey)}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-[0.85rem] transition-colors hover:border-accent hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <CurrentlyLearning />
    </SectionShell>
  )
}
