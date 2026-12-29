export interface NavItem {
  id: string
  labelKey: string
  href: string
}

export const navItems: NavItem[] = [
  { id: 'about', labelKey: 'nav.about', href: '/#about' },
  { id: 'services', labelKey: 'nav.services', href: '/#services' },
  { id: 'tech', labelKey: 'nav.tech', href: '/#tech' },
  { id: 'experience', labelKey: 'nav.experience', href: '/#experience' },
  { id: 'other-projects', labelKey: 'nav.otherProjects', href: '/#other-projects' },
  { id: 'ai', labelKey: 'nav.ai', href: '/#ai-tools' },
  { id: 'certificates', labelKey: 'nav.certificates', href: '/#certificates' },
  { id: 'contact', labelKey: 'nav.contact', href: '/#contact' },
]
