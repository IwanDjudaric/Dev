export const links = {
  email: 'djudariciwan@gmail.com',
  linkedin:
    'https://www.linkedin.com/in/iwan-djudaric-3443053a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
  github: 'https://github.com/IwanDjudaric',
} as const

/* Section ids in page order; the folio number is the position + 1. */
export const SECTIONS = ['index', 'work', 'about', 'contact'] as const
export type SectionId = (typeof SECTIONS)[number]

export const folio = (id: SectionId) =>
  `${String(SECTIONS.indexOf(id) + 1).padStart(2, '0')} / ${String(SECTIONS.length).padStart(2, '0')}`
