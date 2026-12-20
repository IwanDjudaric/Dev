'use client'

import { LOCALES, copy } from '@/content/copy'
import { useLocale } from './LocaleProvider'
import styles from './LangToggle.module.css'

export function LangToggle({ className = '' }: { className?: string }) {
  const { locale, setLocale, t } = useLocale()

  return (
    <div
      className={`${styles.toggle} ${className}`}
      data-lang-toggle
      role="group"
      aria-label={t.langToggle}
    >
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className={`${styles.btn} label`}
          aria-pressed={code === locale}
          onClick={() => setLocale(code)}
        >
          {code}
          <span className="sr-only"> {copy[code].label}</span>
        </button>
      ))}
    </div>
  )
}
