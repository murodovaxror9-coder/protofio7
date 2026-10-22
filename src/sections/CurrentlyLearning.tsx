import { learningItems } from '../data/learning'
import { useT } from '../hooks/useT'

/** "Hozir o'rganmoqdaman" bloki — TechStack bo'limi ichida ko'rsatiladi. */
export function CurrentlyLearning() {
  const t = useT()

  return (
    <div id="learning" className="mt-10 rounded-md border border-line bg-surface p-5 sm:p-6">
      <h3 className="font-semibold">{t('learning.title')}</h3>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5">
        {learningItems.map((item) => (
          <li key={item.id} className="text-muted">
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
