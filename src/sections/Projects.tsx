import { ExternalLink, Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { useT } from '../hooks/useT'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

const FORMO_URL = 'https://formo.uz/'

export function Projects() {
  const t = useT()
  const { dict } = useLanguage()
  const [status, setStatus] = useState<FormStatus>('idle')
  const [form, setForm] = useState({ name: '', phone: '', size: '', note: '' })
  const sizeOptions = dict.projects.sizeOptions as unknown as string[]

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('/api/send-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'formo-order',
          name: form.name.trim(),
          phone: form.phone.trim(),
          size: form.size.trim(),
          note: form.note.trim(),
        }),
      })

      if (!res.ok) throw new Error('Request failed')

      setStatus('success')
      setForm({ name: '', phone: '', size: '', note: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-10 border-b border-line pb-4">
          <p className="text-[0.95rem] font-medium text-accent">{t('projects.label')}</p>
          <h2 id="projects-title" className="display mt-1 text-2xl sm:text-[1.75rem]">
            {t('projects.title')}
          </h2>
        </div>

        <div className="rounded-md border border-line bg-surface p-6 sm:p-8">
          <p className="text-xl font-semibold">{t('projects.subtitle')}</p>
          <p className="mt-3 max-w-[56ch] text-muted">{t('projects.intro')}</p>
          <a href={FORMO_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-6">
            {t('projects.visitSite')} <ExternalLink size={16} aria-hidden="true" />
          </a>

          <hr className="my-8 border-line" />

          <form onSubmit={handleSubmit}>
            <h3 className="text-lg font-semibold">{t('projects.orderFormTitle')}</h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="formo-name" className="field-label">
                  {t('projects.formName')}
                </label>
                <input
                  id="formo-name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="formo-phone" className="field-label">
                  {t('projects.formPhone')}
                </label>
                <input
                  id="formo-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+998"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="field"
                />
              </div>
            </div>

            <fieldset className="mt-5">
              <legend className="field-label">{t('projects.formSize')}</legend>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map((option) => (
                  <label key={option} className="cursor-pointer">
                    <input
                      type="radio"
                      name="formo-size"
                      value={option}
                      required
                      checked={form.size === option}
                      onChange={() => setForm((f) => ({ ...f, size: option }))}
                      className="peer sr-only"
                    />
                    <span className="flex h-11 min-w-12 items-center justify-center rounded-[4px] border border-line bg-paper px-3 text-[0.95rem] font-medium transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-5">
              <label htmlFor="formo-note" className="field-label">
                {t('projects.formNote')}
              </label>
              <textarea
                id="formo-note"
                rows={3}
                value={form.note}
                onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                className="field resize-none"
              />
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn btn-primary mt-6 w-full">
              {status === 'sending' ? (
                <>
                  <Loader2 size={17} className="animate-spin" aria-hidden="true" /> {t('projects.formSending')}
                </>
              ) : (
                t('projects.formSubmit')
              )}
            </button>

            <p role="status" className="mt-3 min-h-6 text-center text-[0.95rem] font-medium">
              {status === 'success' && (
                <span className="text-green-600 dark:text-green-400">{t('projects.formSuccess')}</span>
              )}
              {status === 'error' && <span className="text-red-600 dark:text-red-400">{t('projects.formError')}</span>}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
