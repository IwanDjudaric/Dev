'use client'

import { useEffect, useState } from 'react'
import { SECTIONS, folio, type SectionId } from '@/content/links'
import { useLocale } from './LocaleProvider'
import { LangToggle } from './LangToggle'
import styles from './Header.module.css'

/* Tracks which section crosses the middle of the viewport. */
function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('index')

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))

    // On tall viewports the contact plate is shorter than half the screen,
    // so the midline never reaches it: treat the bottom of the page as it.
    const onScroll = () => {
      const root = document.documentElement
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        setActive('contact')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return active
}

export function Header() {
  const { t } = useLocale()
  const active = useActiveSection()

  const labels: Record<SectionId, string> = {
    index: t.hero.index,
    work: t.work.index,
    about: t.about.index,
    contact: t.contact.index,
  }

  const nav: { id: SectionId; label: string }[] = [
    { id: 'work', label: t.nav.work },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ]

  return (
    <header className={`${styles.header} grid`}>
      <a className={styles.mark} href="#index">
        Iwan Djudaric
      </a>

      <p className={`${styles.running} label`} aria-hidden="true">
        <span>{labels[active]}</span>
        <span>{folio(active)}</span>
      </p>

      <nav className={styles.nav} aria-label={t.navLabel}>
        <ul className={styles.list}>
          {nav.map((item) => (
            <li key={item.id}>
              <a
                className={`${styles.link} meta`}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <LangToggle className={styles.toggle} />
    </header>
  )
}
