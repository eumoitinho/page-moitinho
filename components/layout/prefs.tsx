"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { useLanguage } from "@/contexts/language-context"

export function useMounted() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}

export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLanguage()
  return (
    <div className={`label flex items-center gap-1 ${className}`} role="group" aria-label="Language">
      {(["en", "pt"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className="text-ink-3">/</span>}
          <button
            type="button"
            onClick={() => setLocale(l)}
            aria-pressed={locale === l}
            className={`min-h-6 min-w-6 transition-colors ${locale === l ? "text-ink" : "text-ink-3 hover:text-ink"}`}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  )
}

export function ThemeSwitch({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()
  const dark = mounted && resolvedTheme === "dark"
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={`group label flex min-h-6 items-center gap-2 text-ink-2 transition-colors hover:text-ink ${className}`}
    >
      <span
        aria-hidden
        className="relative inline-block size-3 overflow-hidden rounded-full border border-current transition-transform duration-500 ease-[var(--ease-snap)] group-hover:rotate-180"
      >
        <span className="absolute inset-y-0 left-0 w-1/2 bg-current" />
      </span>
      <span suppressHydrationWarning>{mounted ? (dark ? "Dark" : "Light") : "Theme"}</span>
      <span className="sr-only"> theme — switch to {dark ? "light" : "dark"}</span>
    </button>
  )
}
