'use client'

import type { CSSProperties } from 'react'
import { projectMeta } from '@/content/copy'
import { useLocale } from './LocaleProvider'
import { Plate } from './Plate'
import { SectionOpener } from './SectionOpener'
import styles from './WorkIndex.module.css'

export function WorkIndex() {
  const { t } = useLocale()
  const projects = projectMeta.map((p, i) => ({
    ...p,
    ...t.projects[p.id],
    n: String(i + 1).padStart(2, '0'),
  }))

  return (
    <section
      id="work"
      className={`${styles.work} section grid`}
      aria-labelledby="work-title"
    >
      <SectionOpener id="work" kicker={<p className="label">{t.work.index}</p>} />

      <h2
        id="work-title"
        className={styles.title}
        data-reveal
        style={{ '--i': 1 } as CSSProperties}
      >
        {t.work.sub}
      </h2>

      <ol className={styles.list} role="list">
        {projects.map((p, i) => (
          <li
            key={p.id}
            className={`${styles.row} row`}
            data-reveal
            style={{ '--i': i * 1.34 } as CSSProperties}
          >
            <span className={styles.num} aria-hidden="true">
              {p.n}
            </span>
            <h3 className={styles.name}>
              <span className="sr-only">{p.n} </span>
              {p.title}
            </h3>
            <p className={styles.meta}>
              <span className={styles.tag}>{p.tag}</span>
              <span className={styles.dot} aria-hidden="true">
                {' · '}
              </span>
              <span className={`${styles.year} meta nums`}>{p.year}</span>
            </p>
            <p className={styles.desc}>{p.desc}</p>
            <div className={styles.foot}>
              <p className="meta">{p.tech}</p>
              {(p.live || p.code) && (
                <ul className={styles.links}>
                  {p.live && (
                    <li>
                      <a
                        className={`${styles.link} meta`}
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.work.live}
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only">
                          {' '}
                          {p.title} {t.newTab}
                        </span>
                      </a>
                    </li>
                  )}
                  {p.code && (
                    <li>
                      <a
                        className={`${styles.link} meta`}
                        href={p.code}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.work.code}
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only">
                          {' '}
                          {p.title} {t.newTab}
                        </span>
                      </a>
                    </li>
                  )}
                </ul>
              )}
            </div>
            <div className={styles.plate}>
              <Plate variant={p.id} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
