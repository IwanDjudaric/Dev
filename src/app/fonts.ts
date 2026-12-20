import { Newsreader, Schibsted_Grotesk } from 'next/font/google'

/* Newsreader is the voice: everything meant to be read. */
export const serif = Newsreader({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-serif',
  display: 'swap',
})

/* Schibsted Grotesk is the apparatus: labels, folios, nav, meta. */
export const sans = Schibsted_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
})
