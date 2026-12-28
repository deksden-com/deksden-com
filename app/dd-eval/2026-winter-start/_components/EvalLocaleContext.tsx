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
import {
  EVAL_LANG_COOKIE,
  EVAL_LANG_STORAGE_KEY,
  detectClientEvalLocale,
  normalizeEvalLocale,
  type EvalLocale,
} from '../_lib/locale'
import { replaceSearchParams } from '../_lib/url-state'

interface EvalLocaleContextValue {
  locale: EvalLocale
  setLocale: (next: EvalLocale) => void
  isEn: boolean
  isRu: boolean
  pick: <T>(ru: T, en: T) => T
}

const EvalLocaleContext = createContext<EvalLocaleContextValue | null>(null)

function writeLangCookie(lang: EvalLocale) {
  try {
    document.cookie = `${EVAL_LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`
  } catch {
    // ignore cookie errors
  }
}

export function EvalLocaleProvider({
  initialLocale,
  hasExplicitChoice,
  matchedServerSignal,
  fromQuery,
  children,
}: {
  initialLocale: EvalLocale
  hasExplicitChoice: boolean
  matchedServerSignal: boolean
  fromQuery: boolean
  children: ReactNode
}) {
  const [locale, setLocaleState] = useState<EvalLocale>(initialLocale)

  useEffect(() => {
    if (fromQuery || hasExplicitChoice) {
      setLocaleState(initialLocale)
      return
    }
    try {
      const saved = normalizeEvalLocale(localStorage.getItem(EVAL_LANG_STORAGE_KEY))
      if (saved) {
        setLocaleState(saved)
        writeLangCookie(saved)
        return
      }
    } catch {
      // ignore storage errors
    }
    if (!matchedServerSignal) {
      const detected = detectClientEvalLocale()
      if (detected === 'ru') {
        setLocaleState('ru')
      }
    }
  }, [initialLocale, fromQuery, hasExplicitChoice, matchedServerSignal])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
  }, [locale])

  const setLocale = useCallback((next: EvalLocale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(EVAL_LANG_STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
    writeLangCookie(next)
    replaceSearchParams({ lang: next })
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next
    }
  }, [])

  const value = useMemo<EvalLocaleContextValue>(
    () => ({
      locale,
      setLocale,
      isEn: locale === 'en',
      isRu: locale === 'ru',
      pick: <T,>(ru: T, en: T) => (locale === 'en' ? en : ru),
    }),
    [locale, setLocale]
  )

  return <EvalLocaleContext.Provider value={value}>{children}</EvalLocaleContext.Provider>
}

export function useEvalLocale(): EvalLocaleContextValue {
  const ctx = useContext(EvalLocaleContext)
  if (!ctx) {
    throw new Error('useEvalLocale must be used inside EvalLocaleProvider')
  }
  return ctx
}
