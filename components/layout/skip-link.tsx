"use client"

import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"

export function SkipLink() {
  const { locale } = useLanguage()
  return (
    <a href="#content" className="skip-link label">
      {c("skip", locale)}
    </a>
  )
}
