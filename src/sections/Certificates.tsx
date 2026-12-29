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
      <div className="grid gap-5 sm:grid-cols-2">
        {certificates.map((certificate, i) => (
          <Reveal key={certificate.id} delay={(i % 2) * 0.08}>
            <GlassCard className="flex h-full flex-col">
              <a
                href={certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('certificates.viewImage')}: ${certificate.title}`}
                className="block overflow-hidden rounded-xl border border-line transition-colors hover:border-accent"
              >
                <img
                  src={certificate.image}
                  alt=""
                  width={1320}
                  height={934}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1320/934] h-auto w-full object-cover"
                />
              </a>
              <p className="mt-5 flex items-center gap-2 text-[0.95rem] font-medium text-accent">
                <BadgeCheck size={18} aria-hidden="true" /> {certificate.issuer}
              </p>
              <h3 className="display mt-1.5 text-xl">{certificate.title}</h3>
              <p className="mono mt-1 text-[0.85rem] text-muted">{certificate.date[lang]}</p>
              <p className="mt-3 flex-1 text-[0.95rem] text-muted">{certificate.description[lang]}</p>
              {certificate.verifyUrl && (
                <Magnetic className="mt-5 self-start">
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline px-4 py-2 text-sm"
                  >
                    {t('certificates.verify')} <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </Magnetic>
              )}
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
