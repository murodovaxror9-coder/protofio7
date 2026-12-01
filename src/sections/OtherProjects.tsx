import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '../components/ui/BrandIcons'
import { GlassCard } from '../components/ui/GlassCard'
import { Magnetic } from '../components/ui/Magnetic'
import { Reveal } from '../components/ui/Reveal'
import { SectionShell } from '../components/ui/SectionHeading'
import { otherProjects } from '../data/otherProjects'
import { useLanguage } from '../hooks/useLanguage'
import { useT } from '../hooks/useT'

export function OtherProjects() {
  const t = useT()
  const { lang } = useLanguage()

  return (
    <SectionShell id="other-projects" title={t('otherProjects.title')} index="04" subtitle={t('otherProjects.subtitle')}>
      <p className="max-w-[62ch] text-muted">{t('otherProjects.description')}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {otherProjects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.07}>
            <GlassCard className="flex h-full flex-col">
              <h3 className="display text-lg">{project.name}</h3>
              <p className="mt-2 flex-1 text-[0.95rem] text-muted">{project.description[lang]}</p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2">
                <Magnetic>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline px-4 py-2 text-sm">
                    {t('otherProjects.viewSite')} <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('otherProjects.viewCode')}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <GithubIcon size={16} />
                  </a>
                </Magnetic>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
