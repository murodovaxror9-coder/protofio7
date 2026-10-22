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
    <SectionShell id="testimonials" title={t('testimonials.title')}>
      {published.length ? (
        <>
          <p className="max-w-[62ch] text-muted">{t('testimonials.description')}</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {published.map((item) => (
              <figure key={item.id} className="m-0 border-l-2 border-accent pl-6">
                <blockquote className="m-0 text-lg leading-relaxed">“{item.quote[lang]}”</blockquote>
                <figcaption className="mt-4">
                  <span className="font-semibold">{item.name}</span>
                  <span className="block text-[0.95rem] text-muted">{item.role[lang]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      ) : (
        <div className="max-w-[62ch]">
          <h3 className="text-lg font-semibold">{t('testimonials.emptyTitle')}</h3>
          <p className="mt-2 text-muted">{t('testimonials.emptyDescription')}</p>
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent(t('testimonials.emailSubject'))}`}
            className="btn btn-outline mt-6"
          >
            {t('testimonials.action')}
          </a>
        </div>
      )}
    </SectionShell>
  )
}
