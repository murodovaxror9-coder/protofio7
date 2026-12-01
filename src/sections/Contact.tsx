import { Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { SectionShell } from '../components/ui/SectionHeading'
import { profile } from '../data/profile'
import { useT } from '../hooks/useT'
import { isLinkAvailable } from '../utils/projectUrl'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

const isRealPhone = !/0{2} 0{2} 0{2}$/.test(profile.phone)

export function Contact() {
  const t = useT()
  const [status, setStatus] = useState<FormStatus>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const channels = [
    { label: t('contact.emailLabel'), value: profile.email, href: `mailto:${profile.email}`, show: true },
    {
      label: t('contact.phoneLabel'),
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, '')}`,
      show: isRealPhone,
    },
    {
      label: t('contact.telegramLabel'),
      value: profile.telegram.label,
      href: profile.telegram.url,
      show: isLinkAvailable(profile.telegram.url),
    },
    { label: t('contact.locationLabel'), value: profile.location, href: undefined, show: true },
  ].filter((c) => c.show)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('/api/send-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }),
      })

      if (!res.ok) throw new Error('Request failed')

      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <SectionShell id="contact" title={t('contact.title')} index="07" subtitle={t('contact.subtitle')}>
      <p className="max-w-[56ch] text-xl leading-relaxed">{t('contact.description')}</p>

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        <Reveal delay={0.1} className="glass glow-border rounded-2xl p-2">
          <dl className="m-0">
            {channels.map((c) => (
              <div key={c.label} className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-line px-4 py-4 first:border-t-0">
                <dt className="text-[0.95rem] text-muted">{c.label}</dt>
                <dd className="m-0 font-medium">
                  {c.href ? (
                    <a
                      href={c.href}
                      className="text-link"
                      {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.2}>
        <form onSubmit={handleSubmit} className="glass glow-border spotlight-card space-y-5 rounded-2xl p-6">
          <div>
            <label htmlFor="name" className="field-label">
              {t('contact.formName')}
            </label>
            <input
              id="name"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="field bg-surface"
            />
          </div>

          <div>
            <label htmlFor="email" className="field-label">
              {t('contact.formEmail')}
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="field bg-surface"
            />
          </div>

          <div>
            <label htmlFor="message" className="field-label">
              {t('contact.formMessage')}
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className="field resize-none bg-surface"
            />
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto">
            {status === 'sending' ? (
              <>
                <Loader2 size={17} className="animate-spin" aria-hidden="true" /> {t('contact.formSending')}
              </>
            ) : (
              t('contact.formSubmit')
            )}
          </button>

          <p role="status" className="min-h-6 text-[0.95rem] font-medium">
            {status === 'success' && (
              <span className="text-green-600 dark:text-green-400">{t('contact.formSuccess')}</span>
            )}
            {status === 'error' && <span className="text-red-600 dark:text-red-400">{t('contact.formError')}</span>}
          </p>
        </form>
        </Reveal>
      </div>
    </SectionShell>
  )
}
