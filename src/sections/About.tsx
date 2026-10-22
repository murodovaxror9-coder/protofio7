import { SectionShell } from '../components/ui/SectionHeading'
import { profile } from '../data/profile'
import { useT } from '../hooks/useT'

export function About() {
  const t = useT()

  const facts = [
    { label: t('about.locationLabel'), value: profile.location },
    { label: t('about.affiliationLabel'), value: profile.affiliation },
    {
      label: t('about.emailLabel'),
      value: (
        <a href={`mailto:${profile.email}`} className="text-link">
          {profile.email}
        </a>
      ),
    },
    {
      label: t('about.githubTitle'),
      value: (
        <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="text-link break-all">
          {profile.github.label}
        </a>
      ),
    },
  ]

  return (
    <SectionShell id="about" title={t('about.title')}>
      <div className="max-w-[62ch] space-y-5">
        <p className="text-xl leading-relaxed">{t('about.paragraph1')}</p>
        <p className="text-muted">{t('about.paragraph2')}</p>
        <p className="text-muted">{t('about.paragraph3')}</p>
      </div>

      <dl className="mt-12 border-b border-line">
        {facts.map((fact) => (
          <div key={fact.label} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="text-[0.95rem] text-muted">{fact.label}</dt>
            <dd className="m-0 font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  )
}
