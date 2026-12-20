'use client'

import { links } from '@/content/links'
import { useLocale } from './LocaleProvider'
import { ContactBand, ContactComposition } from './compositions'
import { SectionOpener } from './SectionOpener'
import styles from './Contact.module.css'

export function Contact() {
  const { t } = useLocale()
  const [user, domain] = links.email.split('@')

  const socials = [
    { label: 'LinkedIn', href: links.linkedin },
    { label: 'GitHub', href: links.github },
  ]

  return (
    <footer id="contact" className={styles.plate}>
      <section
        className={`${styles.section} section grid`}
        aria-labelledby="contact-title"
      >
        <SectionOpener
          id="contact"
          kicker={
            <h2 id="contact-title" className="label">
              {t.contact.index}
            </h2>
          }
        />

        <div className={styles.emailRow} data-reveal>
          <a className={styles.email} href={`mailto:${links.email}`}>
            {user}
            <wbr />@{domain}
          </a>
        </div>

        <div className={styles.horizon}>
          <ul className={styles.socials}>
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  className={styles.social}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                  <span aria-hidden="true"> ↗</span>
                  <span className="sr-only"> {t.newTab}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.compo}>
            <ContactComposition />
          </div>
          <div className={styles.band}>
            <ContactBand />
          </div>
        </div>

        <div className={styles.line} aria-hidden="true" />

        <div className={`${styles.foot} label`}>
          <span>Iwan Djudaric</span>
          <a className={styles.top} href="#index">
            {t.hero.index}
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </section>
    </footer>
  )
}
