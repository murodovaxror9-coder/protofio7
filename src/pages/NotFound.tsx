import { Link } from 'react-router-dom'
import { useT } from '../hooks/useT'

export function NotFound() {
  const t = useT()

  return (
    <section className="flex min-h-[75vh] items-center pt-28 pb-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 sm:px-8">
        <h1 className="display text-gradient text-[clamp(3rem,10vw,6rem)] leading-none">404</h1>
        <h2 className="text-2xl font-semibold">{t('notFound.title')}</h2>
        <p className="max-w-[48ch] text-muted">{t('notFound.description')}</p>
        <Link to="/" className="btn btn-primary mt-2">
          {t('notFound.backHome')}
        </Link>
      </div>
    </section>
  )
}

export default NotFound
