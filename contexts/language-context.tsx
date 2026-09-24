"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Locale } from "@/lib/i18n"
import { getTranslation, type TranslationKeys } from "@/lib/i18n"

interface LanguageContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKeys) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")

  useEffect(() => {
    let saved: Locale | null = null
    try {
      saved = localStorage.getItem("locale") as Locale | null
    } catch {}
    if (saved && (saved === "en" || saved === "pt")) {
      setLocaleState(saved)
    } else {
      // Detectar idioma do navegador
      const browserLang = navigator.language.toLowerCase()
      setLocaleState(browserLang.startsWith("pt") ? "pt" : "en")
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en"
  }, [locale])

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    try {
      localStorage.setItem("locale", newLocale)
    } catch {}
  }

  const t = (key: TranslationKeys) => getTranslation(locale, key)

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}

