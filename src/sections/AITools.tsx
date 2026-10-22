import { SectionShell } from '../components/ui/SectionHeading'
import { aiTools } from '../data/aiTools'
import { useT } from '../hooks/useT'

export function AITools() {
  const t = useT()

  return (
    <SectionShell id="ai-tools" title={t('aiTools.title')}>
      <ul className="grid gap-x-10 sm:grid-cols-2">
        {aiTools.map((tool) => (
          <li key={tool.id} className="border-t border-line py-5">
            <h3 className="font-semibold">{tool.name}</h3>
            <p className="mt-1.5 text-muted">{t(tool.descriptionKey)}</p>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
