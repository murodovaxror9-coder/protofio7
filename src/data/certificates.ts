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
  // Leave out when the issuer has no public verification page.
  verifyUrl?: string
}

// Newest first.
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
  {
    id: 'mars-frontend-2026',
    title: 'Front-End',
    issuer: 'Mars IT School',
    date: { uz: '2026-yil 27-noyabr', en: 'November 27, 2026' },
    description: {
      uz: 'Front-End yo‘nalishi bo‘yicha 108 akademik soatlik o‘quv dasturini tamomladim.',
      en: 'Completed a Front-End program of 108 academic hours.',
    },
    image: '/certificates/mars-frontend-2026.webp',
    verifyUrl: 'https://space.marsit.uz/cert/e0efc2e4555c42f6882c3128db0c3769',
  },
  {
    id: 'mars-techstars-ai-hackathon-2026',
    title: 'Mars × Techstars AI Hackathon',
    issuer: 'Mars IT School',
    date: { uz: '2026-yil 27-noyabr', en: 'November 27, 2026' },
    description: {
      uz: 'Techstars Startup Week doirasidagi hackathonda «CodeStorm» jamoasi tarkibida «Mahalladosh» loyihasi bilan ishtirok etdim.',
      en: 'Took part in the Techstars Startup Week hackathon with team CodeStorm and the Mahalladosh project.',
    },
    image: '/certificates/mars-techstars-ai-hackathon-2026.webp',
  },
  {
    id: 'mars-hackathon-2026',
    title: 'Mars Hackathon',
    issuer: 'Mars IT School',
    date: { uz: '2026-yil 16-avgust', en: 'August 16, 2026' },
    description: {
      uz: 'Avgust oyidagi tanlov-saralash bosqichida «Delete Group» jamoasi bilan ishtirok etdim.',
      en: 'Took part in the August selection round with team Delete Group.',
    },
    image: '/certificates/mars-hackathon-2026.webp',
    verifyUrl: 'https://space.marsit.uz/cert/c3f16e01c70b4b36833191704541355e',
  },
]
