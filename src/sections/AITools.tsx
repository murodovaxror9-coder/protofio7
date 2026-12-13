import { Bot, MessageSquare, MousePointer2 } from 'lucide-react'
import type { ComponentType } from 'react'
import { GithubIcon } from '../components/ui/BrandIcons'
import { GlassCard } from '../components/ui/GlassCard'
import { Reveal } from '../components/ui/Reveal'
import { SectionShell } from '../components/ui/SectionHeading'
import { aiTools } from '../data/aiTools'
import { useT } from '../hooks/useT'

const icons: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  claude: Bot,
  chatgpt: MessageSquare,
  cursor: MousePointer2,
  copilot: GithubIcon,
}

export function AITools() {
  const t = useT()

  return (
    <SectionShell id="ai-tools" title={t('aiTools.title')} index="06" subtitle={t('aiTools.subtitle')}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {aiTools.map((tool, i) => {
          const Icon = icons[tool.id] ?? Bot
          return (
            <Reveal key={tool.id} delay={i * 0.08}>
              <GlassCard className="h-full">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent-1/20 to-accent-3/20 text-accent">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold">{tool.name}</h3>
                <p className="mt-1.5 text-muted">{t(tool.descriptionKey)}</p>
              </GlassCard>
            </Reveal>
          )
        })}
      </div>
    </SectionShell>
  )
}
