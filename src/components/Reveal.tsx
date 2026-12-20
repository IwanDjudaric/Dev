'use client'

import { useEffect } from 'react'

/* Marks every [data-reveal] element as shown once it scrolls into view.
   Uses a data attribute rather than a class so React re-renders (e.g. a
   language switch) never wipe the revealed state. */
export function Reveal() {
  useEffect(() => {
    // Tells the head script's failsafe that the app is alive.
    document.documentElement.setAttribute('data-hydrated', '')

    const els = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    )
    const show = (el: Element) => el.setAttribute('data-shown', '')

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      els.forEach(show)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          show(entry.target)
          io.unobserve(entry.target)
        }
      },
      { threshold: 0.2 },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return null
}
