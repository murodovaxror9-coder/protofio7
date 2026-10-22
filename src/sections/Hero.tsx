import { Download } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { profile } from '../data/profile'
import { useT } from '../hooks/useT'
import { isLinkAvailable } from '../utils/projectUrl'

const socialLinks = [
  { icon: GithubIcon, href: profile.github.url, label: 'GitHub' },
  { icon: LinkedinIcon, href: profile.linkedin.url, label: 'LinkedIn' },
].filter((social) => isLinkAvailable(social.href))

export function Hero() {
  const t = useT()

  return (
    <section id="top" className="pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <img
          src="/profile-photo.webp"
          alt={profile.name}
          width={128}
          height={128}
          fetchPriority="high"
          decoding="async"
          className="mx-auto h-28 w-28 rounded-full object-cover ring-1 ring-line sm:h-32 sm:w-32"
        />

        <p className="mt-6 flex items-center justify-center gap-2 text-[0.95rem] text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          {t('hero.badge')}
        </p>

        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,3.5rem)] leading-tight">{profile.name}</h1>

        <p className="mt-3 text-xl font-medium text-accent">
          {t('hero.role')}, {t('hero.city')}
        </p>

        <p className="mx-auto mt-4 max-w-[52ch] text-muted">{t('hero.description')}</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="btn btn-primary">
            {t('hero.ctaPrimary')}
          </a>
          <a href="#contact" className="btn btn-outline">
            {t('hero.ctaSecondary')}
          </a>
          <a href="/resume.pdf" download className="btn btn-outline">
            <Download size={17} aria-hidden="true" /> {t('hero.ctaResume')}
          </a>
          <span className="flex items-center gap-1">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
              >
                <social.icon size={20} />
              </a>
            ))}
          </span>
        </div>
      </div>
    </section>
  )
}
