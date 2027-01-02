"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { CAPABILITIES, HIGHLIGHTS, RECOGNITION } from "@/lib/capabilities"
import { Reveal } from "@/components/motion/primitives"
import { Roll, SwapArrow } from "@/components/ui-icons"
import type { Experience } from "@/types/portfolio"

export function Capabilities({ level = "h3" }: { level?: "h2" | "h3" }) {
  const { locale } = useLanguage()
  const H = level
  return (
    <div className="grid-12 gap-y-8">
      <H className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-3">{c("capabilities", locale)}</H>
      <ol className="col-span-4 md:col-span-8 lg:col-span-9">
        {CAPABILITIES.map((cap, i) => (
          <Reveal as="li" key={cap.en} delay={Math.min(i, 4) * 0.04} className="grid items-baseline gap-x-[var(--gutter)] border-t border-line py-3 md:grid-cols-2">
            <span className="text-[length:var(--step-2)] font-medium leading-[1.05] tracking-[-0.035em]">
              {locale === "en" ? cap.en : cap.pt}
            </span>
            <span className="label mt-2 text-ink-3 md:mt-0">{cap.tools}</span>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

export function Timeline({ experiences, limit }: { experiences: Experience[]; limit?: number }) {
  const { locale } = useLanguage()
  const items = limit ? experiences.slice(0, limit) : experiences
  const period = (s: string) => s.replace(/Present/g, c("present", locale))
  return (
    <div>
      <h3 className="label mb-4 text-ink-3">{c("experience", locale)}</h3>
      <ol>
        {items.map((e) => (
          <li key={e.id} className="grid grid-cols-[1fr_auto] gap-x-4 border-t border-line py-3 md:grid-cols-[9.5rem_1fr_1.2fr]">
            <span className="label order-2 pt-1 text-right text-ink-3 md:order-none md:text-left">{period(e.year)}</span>
            <span className="order-1 font-medium tracking-[-0.015em] md:order-none">{e.company}</span>
            <span className="order-3 col-span-2 text-ink-2 md:col-span-1">{getLocalizedText(e.role, locale)}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function AboutLinks({ profile = true }: { profile?: boolean }) {
  const { locale } = useLanguage()
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2">
      {profile && (
        <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 font-medium">
          <Roll>{c("fullAbout", locale)}</Roll>
          <span className="text-signal">
            <SwapArrow dir="right" />
          </span>
        </Link>
      )}
      <Link href="/bio" className="group inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-ink">
        <Roll>{c("bio", locale)}</Roll>
        <SwapArrow dir="right" />
      </Link>
    </div>
  )
}

export function Highlights({ level = "h3" }: { level?: "h2" | "h3" }) {
  const { locale } = useLanguage()
  const H = level
  return (
    <div className="grid-12 gap-y-6">
      <H className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-3">{c("highlights", locale)}</H>
      <ol className="col-span-4 grid gap-x-[var(--gutter)] md:col-span-8 md:grid-cols-2 lg:col-span-9">
        {HIGHLIGHTS.map((h, i) => (
          <Reveal as="li" key={h.value} delay={Math.min(i, 3) * 0.05} className="border-t border-line py-5">
            <p className="display text-[length:clamp(2.5rem,1.6rem+3vw,4.5rem)] text-ink">{h.value}</p>
            <p className="mt-2 max-w-[40ch] text-ink-2">{h[locale]}</p>
            <p className="label mt-3 text-ink-3">{h.source}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

export function Recognition({ level = "h3" }: { level?: "h2" | "h3" }) {
  const { locale } = useLanguage()
  const H = level
  return (
    <div>
      <H className="label mb-4 text-ink-3">{c("recognition", locale)}</H>
      <ul>
        {RECOGNITION.map((r) => (
          <li key={r.year + r.en} className="grid grid-cols-[1fr_auto] gap-x-4 border-t border-line py-3">
            <span className="text-ink">{r[locale]}</span>
            <span className="label pt-1 text-ink-3">{r.year}</span>
          </li>
        ))}
      </ul>
      <p className="label mb-3 mt-8 text-ink-3">{c("languages", locale)}</p>
      <p className="border-t border-line pt-3">{c("languageList", locale)}</p>
    </div>
  )
}
