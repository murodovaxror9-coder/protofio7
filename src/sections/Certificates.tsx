import { BadgeCheck, ExternalLink } from 'lucide-react'
import { GlassCard } from '../components/ui/GlassCard'
import { Magnetic } from '../components/ui/Magnetic'
import { Reveal } from '../components/ui/Reveal'
import { SectionShell } from '../components/ui/SectionHeading'
import { certificates } from '../data/certificates'
import { useLanguage } from '../hooks/useLanguage'
import { useT } from '../hooks/useT'

export function Certificates() {
  const t = useT()
  const { lang } = useLanguage()

  return (
    <SectionShell id="certificates" title={t('certificates.title')} index="07" subtitle={t('certificates.subtitle')}>
      <div className="grid gap-5">
        {certificates.map((certificate, i) => (
          <Reveal key={certificate.id} delay={i * 0.08}>
            <GlassCard className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
              <img
                src={certificate.image}
                alt={`${certificate.title} — ${certificate.issuer}`}
                width={1320}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl border border-line"
              />
              <div>
                <p className="flex items-center gap-2 font-medium text-accent">
                  <BadgeCheck size={18} aria-hidden="true" /> {certificate.issuer}
                </p>
                <h3 className="display mt-2 text-2xl">{certificate.title}</h3>
                <p className="mono mt-1 text-[0.85rem] text-muted">{certificate.date[lang]}</p>
                <p className="mt-3 text-muted">{certificate.description[lang]}</p>
                <Magnetic className="mt-6">
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline px-4 py-2 text-sm"
                  >
                    {t('certificates.verify')} <ExternalLink size={14} aria-hidden="true" />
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
