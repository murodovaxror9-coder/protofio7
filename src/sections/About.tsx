import { GraduationCap, Mail, MapPin } from 'lucide-react'
import { GithubIcon } from '../components/ui/BrandIcons'
import { Reveal } from '../components/ui/Reveal'
import { SectionShell } from '../components/ui/SectionHeading'
import { profile } from '../data/profile'
import { useT } from '../hooks/useT'

export function About() {
  const t = useT()

  const facts = [
    { icon: MapPin, label: t('about.locationLabel'), value: profile.location },
    { icon: GraduationCap, label: t('about.affiliationLabel'), value: profile.affiliation },
    {
      icon: Mail,
      label: t('about.emailLabel'),
      value: (
        <a href={`mailto:${profile.email}`} className="text-link break-all">
          {profile.email}
        </a>
      ),
    },
    {
      icon: GithubIcon,
      label: t('about.githubTitle'),
      value: (
        <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="text-link break-all">
          {profile.github.label}
        </a>
      ),
    },
  ]

  return (
    <SectionShell id="about" title={t('about.title')} index="01" subtitle={t('about.subtitle')}>
      <Reveal delay={0.1} className="max-w-[62ch] space-y-5">
        <p className="text-xl leading-relaxed">{t('about.paragraph1')}</p>
        <p className="text-muted">{t('about.paragraph2')}</p>
        <p className="text-muted">{t('about.paragraph3')}</p>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact, i) => (
          <Reveal key={fact.label} delay={0.1 + i * 0.07}>
            <div className="glass spotlight-card flex items-start gap-3 rounded-xl p-4 transition-transform hover:-translate-y-1">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent-1/20 to-accent-3/20 text-accent">
                <fact.icon size={17} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-[0.85rem] text-muted">{fact.label}</dt>
                <dd className="m-0 font-medium">{fact.value}</dd>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
