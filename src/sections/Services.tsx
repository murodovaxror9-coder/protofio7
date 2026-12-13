import { Bot, LayoutTemplate, MonitorSmartphone, Server } from 'lucide-react'
import type { ComponentType } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { Reveal } from '../components/ui/Reveal'
import { SectionShell } from '../components/ui/SectionHeading'
import { services, type Service } from '../data/services'
import { useT } from '../hooks/useT'

const icons: Record<Service['id'], ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean }>> = {
  landing: LayoutTemplate,
  webapp: MonitorSmartphone,
  backend: Server,
  bots: Bot,
}

export function Services() {
  const t = useT()

  return (
    <SectionShell id="services" title={t('services.title')} index="02" subtitle={t('services.subtitle')}>
      <div className="grid gap-4 sm:grid-cols-2">
        {services.map((service, i) => {
          const Icon = icons[service.id]
          return (
            <Reveal key={service.id} delay={i * 0.08}>
              <GlassCard className="h-full">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-1/20 to-accent-3/20 text-accent">
                  <Icon size={20} aria-hidden={true} />
                </span>
                <h3 className="display mt-4 text-lg">{t(`services.items.${service.id}.title`)}</h3>
                <p className="mt-1.5 text-muted">{t(`services.items.${service.id}.description`)}</p>
              </GlassCard>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
        <a href="#contact" className="btn btn-primary">
          {t('services.cta')}
        </a>
        <span className="text-muted">{t('services.ctaNote')}</span>
      </Reveal>
    </SectionShell>
  )
}
