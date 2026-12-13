import { motion } from 'framer-motion'
import { SectionShell } from '../components/ui/SectionHeading'
import { experience } from '../data/experience'
import { useT } from '../hooks/useT'

export function Experience() {
  const t = useT()

  return (
    <SectionShell id="experience" title={t('experience.title')} index="04" subtitle={t('experience.subtitle')}>
      <ol className="relative ml-2 border-l" style={{ borderColor: 'color-mix(in srgb, var(--accent) 35%, var(--line))' }}>
        {experience.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative pb-10 pl-8 last:pb-0"
          >
            <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-paper shadow-[0_0_12px_var(--glow)]" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">{t(item.titleKey)}</h3>
              <span className="mono text-[0.85rem] text-muted">{t(item.periodKey)}</span>
            </div>
            <p className="mt-0.5 font-medium text-accent">{item.place}</p>
            <p className="mt-3 max-w-[62ch] text-muted">{t(item.descriptionKey)}</p>
          </motion.li>
        ))}
      </ol>
    </SectionShell>
  )
}
