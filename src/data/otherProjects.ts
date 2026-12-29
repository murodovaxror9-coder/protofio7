import type { LocalizedText } from './testimonials'

export type ProjectCategory = 'fullstack' | 'web' | 'game'

export interface OtherProject {
  id: string
  name: string
  description: LocalizedText
  /** Live demo. Leave undefined when the project has no public deployment. */
  url?: string
  repo?: string
  tags: string[]
  category: ProjectCategory
  featured?: boolean
}

export const projectCategories: ProjectCategory[] = ['fullstack', 'web', 'game']

export const otherProjects: OtherProject[] = [
  {
    id: 'formo',
    name: 'Formo',
    description: {
      uz: 'Futbol formasi va shortikni o‘zingiz dizayn qilib buyurtma berish platformasi. Buyurtmalar Telegram bot orqali qabul qilinadi, mobil ilova ishlab chiqilmoqda.',
      en: 'A platform for designing and ordering your own football jersey and shorts. Orders arrive through a Telegram bot; a mobile app is in development.',
    },
    url: 'https://formo.uz',
    repo: 'https://github.com/akmaljonmordayev/Formo',
    tags: ['React', 'TypeScript', 'Telegram Bot'],
    category: 'fullstack',
    featured: true,
  },
  {
    id: 'mockread',
    name: 'MockRead',
    description: {
      uz: 'IELTS Academic va CEFR Multilevel Reading mock testlari platformasi: Telegram bot orqali parolsiz kirish, talaba paneli, o‘quv markazlari uchun guruh va topshiriqlar (B2B), admin panel.',
      en: 'A mock test platform for IELTS Academic and CEFR Multilevel Reading: passwordless login via a Telegram bot, a student dashboard, groups and assignments for learning centres (B2B), and an admin panel.',
    },
    url: 'https://ieltsmock-two.vercel.app',
    repo: 'https://github.com/murodovaxror9-coder/Ieltsmock',
    tags: ['React', 'Express', 'Turso', 'grammY'],
    category: 'fullstack',
    featured: true,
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
    category: 'fullstack',
    featured: true,
  },
  {
    id: 'bozorcha-3d',
    name: 'Bozorcha 3D',
    description: {
      uz: 'Brauzerda ishlaydigan 3D virtual supermarket: aravacha bilan rastalar bo‘ylab yurish, 145 ta mahsulot (50 xil ichimlik bilan), bosib savatga solish va kassada to‘lash. Instancing va LOD hisobiga silliq ishlaydi.',
      en: 'A 3D virtual supermarket in the browser: walk the aisles with a shopping cart, 145 products (including 50 drinks), click to add items to the cart and pay at the checkout. Instancing and LOD keep it smooth.',
    },
    url: 'https://bozorcha-3d.vercel.app',
    tags: ['Three.js', 'WebGL', 'JavaScript'],
    category: 'web',
  },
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
    category: 'web',
  },
  {
    id: 'c2-3d',
    name: 'C2 — 3D Shooter',
    description: {
      uz: 'Brauzerda ishlaydigan 3D shooter o‘yin: Three.js, HDR post-processing, dushman AI va navigatsiya, mobil sensorli boshqaruv.',
      en: 'A browser-based 3D shooter: Three.js, HDR post-processing, enemy AI with navigation, and mobile touch controls.',
    },
    repo: 'https://github.com/murodovaxror9-coder/c2-3-d',
    tags: ['Three.js', 'JavaScript', 'Vite'],
    category: 'game',
  },
]
