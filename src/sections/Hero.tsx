import { motion, useInView } from 'framer-motion'
import { ArrowDown, Download, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { Magnetic } from '../components/ui/Magnetic'
import { TerminalCard } from '../components/ui/TerminalCard'
import { profile } from '../data/profile'
import { stats } from '../data/stats'
import { useCountUp } from '../hooks/useCountUp'
import { useLanguage } from '../hooks/useLanguage'
import { useT } from '../hooks/useT'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { isLinkAvailable } from '../utils/projectUrl'

const socialLinks = [
  { icon: GithubIcon, href: profile.github.url, label: 'GitHub' },
  { icon: LinkedinIcon, href: profile.linkedin.url, label: 'LinkedIn' },
].filter((social) => isLinkAvailable(social.href))

function StatItem({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const count = useCountUp(value, isInView)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <p className="display text-3xl text-gradient sm:text-4xl">
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </motion.div>
  )
}

export function Hero() {
  const t = useT()
  const { dict, lang } = useLanguage()
  const typingRoles = dict.hero.typingRoles as unknown as string[]
  const typedText = useTypingEffect(typingRoles)

  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium"
            style={{ borderColor: 'color-mix(in srgb, var(--accent) 35%, var(--line))', background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}
          >
            <Sparkles size={14} className="text-accent" aria-hidden="true" />
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" style={{ animation: 'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t('hero.badge')}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="display mt-6 text-[clamp(2.6rem,6.5vw,4.25rem)] leading-[1.05]"
          >
            {t('hero.greeting')} <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mono mt-4 min-h-9 text-xl font-medium text-ink sm:text-2xl"
          >
            {typedText}
            <span className="typing-caret h-[1.1em] translate-y-[0.15em]" aria-hidden="true" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mx-auto mt-5 max-w-[52ch] text-lg text-muted lg:mx-0"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <Magnetic>
              <a href="#other-projects" className="btn btn-primary">
                {t('hero.ctaPrimary')}
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn-outline">
                {t('hero.ctaSecondary')}
              </a>
            </Magnetic>
            <Magnetic>
              <a href="/resume.pdf" download className="btn btn-outline">
                <Download size={17} aria-hidden="true" /> {t('hero.ctaResume')}
              </a>
            </Magnetic>
            <span className="flex items-center gap-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-all hover:-translate-y-0.5 hover:text-accent"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5 }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-8 sm:max-w-md lg:mx-0"
          >
            {stats.map((stat, i) => (
              <StatItem key={stat.id} value={stat.value} suffix={stat.suffix} label={t(stat.labelKey)} delay={0.1 * i} />
            ))}
          </motion.div>
        </div>

        <div className="relative flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="relative" style={{ animation: 'float-y 6s ease-in-out infinite' }}>
              <div
                className="absolute -inset-4 rounded-full opacity-70 blur-2xl"
                style={{ background: 'conic-gradient(from 0deg, var(--accent-1), var(--accent-2), var(--accent-3), var(--accent-1))', animation: 'spin-slow 8s linear infinite' }}
              />
              <div
                className="absolute -inset-1.5 rounded-full"
                style={{ background: 'conic-gradient(from 90deg, var(--accent-1), var(--accent-2), var(--accent-3), var(--accent-1))', animation: 'spin-slow 6s linear infinite reverse' }}
              />
              <img
                src="/profile-photo.webp"
                alt={profile.name}
                width={224}
                height={224}
                fetchPriority="high"
                decoding="async"
                className="relative h-44 w-44 rounded-full border-4 object-cover sm:h-56 sm:w-56"
                style={{ borderColor: 'var(--paper)' }}
              />
            </div>
          </motion.div>

          {/* key resets the greeting lines when the language changes */}
          <TerminalCard key={lang} className="max-w-sm" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <a
          href="#about"
          aria-label={t('footer.scrollDown')}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
          style={{ animation: 'float-y 2.4s ease-in-out infinite' }}
        >
          <ArrowDown size={18} />
        </a>
      </motion.div>
    </section>
  )
}
