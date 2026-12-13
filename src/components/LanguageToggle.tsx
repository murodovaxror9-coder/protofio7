import { useLanguage } from '../hooks/useLanguage'
import { useT } from '../hooks/useT'

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage()
  const t = useT()

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t('footer.switchLang')}
      className="flex h-10 min-w-10 items-center justify-center rounded-md border border-line px-2.5 text-[0.85rem] font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
    >
      {lang === 'uz' ? 'UZ' : 'EN'}
    </button>
  )
}
