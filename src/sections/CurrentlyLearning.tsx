import { Reveal } from '../components/ui/Reveal'
import { learningItems } from '../data/learning'
import { useT } from '../hooks/useT'

/** "Hozir o'rganmoqdaman" bloki — TechStack bo'limi ichida ko'rsatiladi. */
export function CurrentlyLearning() {
  const t = useT()

  return (
    <Reveal delay={0.2} id="learning" className="glass glow-border mt-8 rounded-xl p-5 sm:p-6">
      <h3 className="flex items-center gap-2 font-semibold">
        <span className="relative flex h-2 w-2">
          <span
            className="absolute inline-flex h-full w-full rounded-full bg-accent-2 opacity-75"
            style={{ animation: 'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite' }}
          />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-2" />
        </span>
        {t('learning.title')}
      </h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {learningItems.map((item) => (
          <li
            key={item.id}
            className="rounded-full border border-line bg-paper/40 px-3 py-1 text-[0.85rem] text-muted"
          >
            {item.label}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
