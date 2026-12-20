'use client'

import { folio } from '@/content/links'
import { useLocale } from './LocaleProvider'
import { HeroBand, HeroComposition } from './compositions'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useLocale()
  // "Based / Zuid-Holland, Netherlands" → label + place
  const [basedLabel, place] = t.hero.based.split(' / ')

  return (
    <section
      id="index"
      className={`${styles.hero} section grid`}
      aria-labelledby="h1"
    >
      <div className="kicker-row">
        <p className="kicker label">{t.hero.index}</p>
        <span className="folio label" aria-hidden="true">
          {folio('index')}
        </span>
      </div>

      <h1 id="h1" className={styles.h1}>
        <span className={styles.n1}>Iwan</span>{' '}
        <span className={styles.n2}>Djudaric</span>
        <span className="sr-only">, </span>
        <span className={styles.role}>{t.hero.role}</span>
      </h1>

      <div className={`${styles.bar} bar`} aria-hidden="true" />

      <div className={styles.band}>
        <HeroBand />
      </div>

      <div className={styles.text}>
        <p className={`${styles.lede} lead`}>{t.hero.lede}</p>
        <p className={styles.based}>
          <span className="label">{basedLabel}</span>{' '}
          <span className={styles.place}>{place}</span>
        </p>
      </div>

      <div className={styles.compo}>
        <HeroComposition />
      </div>
    </section>
  )
}
