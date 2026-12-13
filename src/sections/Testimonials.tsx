import { Quote } from 'lucide-react'
import { Magnetic } from '../components/ui/Magnetic'
import { Reveal } from '../components/ui/Reveal'
import { SectionShell } from '../components/ui/SectionHeading'
import { profile } from '../data/profile'
import { testimonials } from '../data/testimonials'
import { useLanguage } from '../hooks/useLanguage'
import { useT } from '../hooks/useT'

export function Testimonials() {
  const t = useT()
  const { lang } = useLanguage()
  const published = testimonials.filter(
    (item) => item.approvedForPublication && item.name.trim() && item.quote[lang].trim(),
  )

  return (
    <SectionShell id="testimonials" title={t('testimonials.title')} index="07">
      {published.length ? (
        <>
          <p className="max-w-[62ch] text-muted">{t('testimonials.description')}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
          {published.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1}>
              <div className="glass spotlight-card relative h-full rounded-2xl p-6 transition-transform hover:-translate-y-1">
                <Quote className="text-accent opacity-50" size={22} aria-hidden="true" />
                <blockquote className="m-0 mt-3 text-lg leading-relaxed">{item.quote[lang]}</blockquote>
                <figcaption className="mt-4">
                  <span className="font-semibold">{item.name}</span>
                  <span className="block text-[0.95rem] text-muted">{item.role[lang]}</span>
                </figcaption>
              </div>
            </Reveal>
          ))}
          </div>
        </>
      ) : (
        <Reveal className="glass glow-border max-w-[62ch] rounded-2xl p-6 sm:p-8">
          <h3 className="text-lg font-semibold">{t('testimonials.emptyTitle')}</h3>
          <p className="mt-2 text-muted">{t('testimonials.emptyDescription')}</p>
          <Magnetic className="mt-6 block">
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(t('testimonials.emailSubject'))}`}
              className="btn btn-outline"
            >
              {t('testimonials.action')}
            </a>
          </Magnetic>
        </Reveal>
      )}
    </SectionShell>
  )
}
