import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LanguageToggle } from '../components/LanguageToggle'
import { ThemeToggle } from '../components/ThemeToggle'
import { Magnetic } from '../components/ui/Magnetic'
import { navItems } from '../data/navigation'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { useT } from '../hooks/useT'

const sectionIds = navItems.map((item) => (item.id === 'ai' ? 'ai-tools' : item.id))

export function Navbar() {
  const t = useT()
  const { pathname } = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)
  const isActive = (id: string) => isHome && (activeId === id || (id === 'ai' && activeId === 'ai-tools'))

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled || isMenuOpen ? 'glass shadow-[0_8px_30px_-15px_rgba(0,0,0,0.3)]' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="/#top" className="group flex items-center gap-2.5 rounded-md">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent-2 opacity-75" style={{ animation: 'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite' }} />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-br from-accent-1 to-accent-3" />
          </span>
          <span className="display whitespace-nowrap text-[1.05rem] transition-colors group-hover:text-gradient">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive(item.id) ? 'true' : undefined}
              className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors ${
                isActive(item.id) ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {isActive(item.id) && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)', border: '1px solid color-mix(in srgb, var(--accent) 35%, var(--line))' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t(item.labelKey)}</span>
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <LanguageToggle />
          <ThemeToggle />
          <Magnetic className="ml-1">
            <a href="/#contact" className="btn btn-primary whitespace-nowrap px-4 py-2.5 text-sm">
              {t('nav.hireMe')}
            </a>
          </Magnetic>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            aria-label={t('footer.menu')}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden xl:hidden"
          >
            <div className="flex flex-col px-5 pb-5 sm:px-8">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-t border-line py-3.5 font-medium"
                >
                  {t(item.labelKey)}
                </motion.a>
              ))}
              <a href="/#contact" onClick={closeMenu} className="btn btn-primary mt-3">
                {t('nav.hireMe')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
