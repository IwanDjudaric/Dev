import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { serif, sans } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'Iwan.Dev',
  description: 'Portfolio.',
}

export const viewport: Viewport = {
  themeColor: '#cccacb',
  colorScheme: 'light',
}

/* Runs before first paint.
   - Flags JS so scroll-reveal content is hidden only when something can
     reveal it again; if the app never hydrates (blocked or failed chunks)
     the flag is withdrawn after a few seconds so nothing stays invisible.
   - A refresh always starts at the top instead of restoring the old
     scroll position (a shared #section link still jumps to its section). */
const jsFlag = `(function(d){d.classList.add('js');try{history.scrollRestoration='manual'}catch(e){}setTimeout(function(){if(!d.hasAttribute('data-hydrated'))d.classList.remove('js')},3000)})(document.documentElement)`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
