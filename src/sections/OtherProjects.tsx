import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Star } from 'lucide-react'
import { useState } from 'react'
import { GithubIcon } from '../components/ui/BrandIcons'
import { GlassCard } from '../components/ui/GlassCard'
import { Magnetic } from '../components/ui/Magnetic'
import { SectionShell } from '../components/ui/SectionHeading'
import { otherProjects, projectCategories, type ProjectCategory } from '../data/otherProjects'
import { useLanguage } from '../hooks/useLanguage'
import { useT } from '../hooks/useT'

type Filter = 'all' | ProjectCategory

export function OtherProjects() {
  const t = useT()
  const { lang } = useLanguage()
  const [filter, setFilter] = useState<Filter>('all')

  const filters: Filter[] = ['all', ...projectCategories.filter((c) => otherProjects.some((p) => p.category === c))]
  const visible = otherProjects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <SectionShell id="other-projects" title={t('otherProjects.title')} index="05" subtitle={t('otherProjects.subtitle')}>
      <p className="max-w-[62ch] text-muted">{t('otherProjects.description')}</p>

      <div role="group" aria-label={t('otherProjects.filterLabel')} className="mt-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:border-accent hover:text-ink'
            }`}
          >
            {t(`otherProjects.filters.${f}`)}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <GlassCard className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="display text-lg">{project.name}</h3>
                  {project.featured && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      <Star size={12} aria-hidden="true" /> {t('otherProjects.featured')}
                    </span>
                  )}
                </div>
                <p className="mt-2 flex-1 text-[0.95rem] text-muted">{project.description[lang]}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-2">
                  {project.url && (
                    <Magnetic>
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline px-4 py-2 text-sm">
                        {t('otherProjects.viewSite')} <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </Magnetic>
                  )}
                  {project.repo && (
                    <Magnetic>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t('otherProjects.viewCode')}: ${project.name}`}
                        className={
                          project.url
                            ? 'flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent'
                            : 'btn btn-outline px-4 py-2 text-sm'
                        }
                      >
                        <GithubIcon size={16} />
                        {!project.url && t('otherProjects.viewCode')}
                      </a>
                    </Magnetic>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionShell>
  )
}
