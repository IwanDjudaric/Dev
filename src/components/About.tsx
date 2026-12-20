'use client'

import type { CSSProperties } from 'react'
import { useLocale } from './LocaleProvider'
import { AboutBand, AboutComposition } from './compositions'
import { SectionOpener } from './SectionOpener'
import styles from './About.module.css'

export function About() {
  const { t } = useLocale()

  return (
    <section
      id="about"
      className={`${styles.about} section grid`}
      aria-labelledby="about-title"
    >
      <SectionOpener
        id="about"
        kicker={
          <h2 id="about-title" className="label">
            {t.about.index}
          </h2>
        }
      />

      <div className={styles.band}>
        <AboutBand />
      </div>

      <div className={styles.compo}>
        <AboutComposition />
      </div>

      <p
        className={`${styles.essay} lead`}
        data-reveal
        style={{ '--i': 1 } as CSSProperties}
      >
        {t.about.text}
      </p>

      <dl
        className={styles.facts}
        data-reveal
        style={{ '--i': 2 } as CSSProperties}
      >
        {t.about.facts.map((f) => (
          <div key={f.term} className={styles.fact}>
            <dt className="label">{f.term}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
