'use client'

import { useEffect } from 'react'

/* In-page links (#work, #about, …) scroll to their section without writing
   the hash into the URL, so a refresh starts at the top of the page rather
   than jumping back to the last section clicked. Focus moves to the
   section, as it would with a normal anchor jump, so keyboard and screen
   reader users continue from there. */
export function AnchorScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]')
      if (!link) return
      const id = link.getAttribute('href')!.slice(1)
      const target = id ? document.getElementById(id) : null
      if (!target) return

      e.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }

    // A hash left over from an older visit would make the next refresh jump
    // too; drop it once it has done its job.
    if (location.hash) {
      history.replaceState(null, '', location.pathname + location.search)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
