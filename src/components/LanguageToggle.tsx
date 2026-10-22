import { useLanguage } from '../hooks/useLanguage'

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label="Switch language"
      className="flex h-10 min-w-10 items-center justify-center rounded-md border border-line px-2.5 text-[0.85rem] font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
    >
      {lang === 'uz' ? 'UZ' : 'EN'}
    </button>
  )
}
