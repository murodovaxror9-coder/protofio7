import { ArrowUp, Mail, Send } from 'lucide-react'
import { InstagramIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { profile } from '../data/profile'
import { useT } from '../hooks/useT'
import { isLinkAvailable } from '../utils/projectUrl'

export function Footer() {
  const t = useT()
  const year = new Date().getFullYear()

  const socials = [
    { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
    { icon: Send, href: profile.telegram.url, label: 'Telegram' },
    { icon: InstagramIcon, href: profile.instagram.url, label: 'Instagram' },
    { icon: LinkedinIcon, href: profile.linkedin.url, label: 'LinkedIn' },
  ].filter((social) => social.label === 'Email' || isLinkAvailable(social.href))

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">{profile.brand}</p>
          <p className="text-[0.9rem] text-muted">
            © {year} {profile.name}. {t('footer.rights')}
          </p>
        </div>

        <div className="flex items-center gap-1">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-11 w-11 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
            >
              <social.icon size={18} />
            </a>
          ))}
          <a
            href="/#top"
            aria-label={t('footer.backToTop')}
            className="ml-2 flex h-11 w-11 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
