'use client'

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'

import { ru } from '@/app/i18n/ru'
import { kz } from '@/app/i18n/kz'

type Language = 'ru' | 'kz'

type Translations = Record<string, string>

const dictionaries: Record<Language, Translations> = {
  ru,
  kz,
}

type LanguageContextValue = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string, params?: Record<string, string | number>) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const STORAGE_KEY = 'event_crm_language'

export function LanguageProvider({ children }: { children: React.ReactNode }): React.ReactElement {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'ru'
    const stored = window.localStorage.getItem(STORAGE_KEY) as Language | null
    return stored === 'ru' || stored === 'kz' ? stored : 'ru'
  })

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang)
    }
  }, [])

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const dict = dictionaries[language] ?? dictionaries.ru
      let template = dict[key] ?? key
      if (params) {
        Object.entries(params).forEach(([k, v]) => {
          template = template.replace(`{${k}}`, String(v))
        })
      }
      return template
    },
    [language]
  )

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
    }),
    [language, setLanguage, t]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}

export function useT(): (key: string, params?: Record<string, string | number>) => string {
  return useLanguage().t
}

export function LanguageToggle(): React.ReactElement {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="inline-flex items-center gap-1 rounded-full border bg-card px-1 py-0.5 text-xs shadow-sm">
      <button
        type="button"
        onClick={() => setLanguage('ru')}
        className={`px-2 py-1 rounded-full transition-colors ${
          language === 'ru' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
        }`}
      >
        RU
      </button>
      <button
        type="button"
        onClick={() => setLanguage('kz')}
        className={`px-2 py-1 rounded-full transition-colors ${
          language === 'kz' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
        }`}
      >
        KZ
      </button>
    </div>
  )
}

