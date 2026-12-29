export interface LocalizedText {
  uz: string
  en: string
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  date: LocalizedText
  description: LocalizedText
  image: string
  verifyUrl: string
}

export const certificates: Certificate[] = [
  {
    id: 'claude-101',
    title: 'Claude 101',
    issuer: 'Claude Academy',
    date: { uz: '2026-yil 29-dekabr', en: 'December 29, 2026' },
    description: {
      uz: 'Claude bilan ishlash asoslari bo‘yicha Claude Academy kursini tamomladim.',
      en: 'Completed the Claude Academy course on the fundamentals of working with Claude.',
    },
    image: '/certificates/claude-101.webp',
    verifyUrl: 'https://academy.claude.com/verify/45dd95e32ef18110be4c76179d84e2b4',
  },
]
