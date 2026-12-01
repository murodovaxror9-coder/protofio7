import type { LocalizedText } from './testimonials'

export interface OtherProject {
  id: string
  name: string
  description: LocalizedText
  url: string
  repo: string
  tags: string[]
}

export const otherProjects: OtherProject[] = [
  {
    id: 'oqim',
    name: 'Oqim',
    description: {
      uz: 'Restoran zalini navbat qoidalari bilan boshqarish paneli — React frontend va Node.js API, Swagger hujjati bilan.',
      en: 'A queue-rule based restaurant floor management panel — React frontend with a Node.js API, documented with Swagger.',
    },
    url: 'https://landing-rose-eight-54.vercel.app',
    repo: 'https://github.com/murodovaxror9-coder/oqim-admin',
    tags: ['React', 'Node.js', 'Swagger'],
  },
  {
    id: 'mahalladosh',
    name: 'Mahalladosh',
    description: {
      uz: 'Mahalla aholisi va ma’muriyati uchun platforma — muammo yuborish, oylik ovoz berish, chat, tadbirlar va e’lonlar (backend + admin panel + mobil ilova).',
      en: 'A platform for mahalla residents and administrators — reporting issues, monthly voting, chat, events and announcements (backend + admin panel + mobile app).',
    },
    url: 'https://mahalla-landing.vercel.app',
    repo: 'https://github.com/murodovaxror9-coder/MahallaStartup',
    tags: ['Next.js', 'Express', 'PostgreSQL'],
  },
]
