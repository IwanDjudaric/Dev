'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { LOCALES, copy, type Copy, type Locale } from '@/content/copy'

const STORAGE_KEY = 'lang'

type LocaleContextValue = {
  locale: Locale
  t: Copy
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (LOCALES as readonly string[]).includes(value)

/* Stored choice first, then the browser's own preference, then English. */
function preferredLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLocale(saved)) return saved
  } catch {
    /* storage unavailable (privacy mode); fall through */
  }
  return navigator.language?.toLowerCase().startsWith('nl') ? 'nl' : 'en'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  // The static export is rendered in English; the visitor's preference is
  // applied after hydration so server and client markup always match.
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const preferred = preferredLocale()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off sync from browser storage after hydration
    if (preferred !== 'en') setLocaleState(preferred)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo(
    () => ({ locale, t: copy[locale], setLocale }),
    [locale, setLocale],
  )

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside <LocaleProvider>')
  return ctx
}
