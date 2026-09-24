"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { CAPABILITIES, HIGHLIGHTS, NUMBERS, RECOGNITION, TOOLKIT } from "@/lib/capabilities"
import { pad } from "@/lib/projects"
import { CountUp, Reveal } from "@/components/motion/primitives"
import { Roll, SwapArrow } from "@/components/ui-icons"
import type { Experience } from "@/types/portfolio"

export function Numbers() {
  const { locale } = useLanguage()
  return (
    <div className="border-y border-ink">
      <p className="label border-b border-line py-2 text-ink-3">{c("numbers", locale)}</p>
      <dl className="grid grid-cols-1 md:grid-cols-3">
        {NUMBERS.map((n, i) => (
          <div
            key={n.key}
            className={`flex items-end justify-between gap-4 py-[var(--space-md)] md:flex-col-reverse md:items-start md:justify-end md:gap-3 ${
              i > 0 ? "border-t border-line md:border-l md:border-t-0 md:pl-[var(--gutter)]" : ""
            }`}
          >
            <dt className="label max-w-[14ch] text-ink-2">{c(n.key, locale)}</dt>
            <dd className="display text-[length:clamp(4rem,2rem+9vw,11rem)]">
              <CountUp to={n.value} suffix={n.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Capabilities({ level = "h3" }: { level?: "h2" | "h3" }) {
  const { locale } = useLanguage()
  const H = level
  return (
    <div className="grid-12 gap-y-8">
      <H className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-3">{c("capabilities", locale)}</H>
      <ol className="col-span-4 md:col-span-8 lg:col-span-9">
        {CAPABILITIES.map((cap, i) => (
          <Reveal as="li" key={cap.en} delay={Math.min(i, 4) * 0.04} className="group grid grid-cols-[2.5rem_1fr] gap-x-2 border-t border-line py-4 md:grid-cols-[3rem_1fr_1fr] md:gap-x-[var(--gutter)]">
            <span className="label pt-2 text-ink-3 transition-colors group-hover:text-signal">{pad(i + 1)}</span>
            <span className="text-[length:var(--step-2)] font-medium leading-[1.05] tracking-[-0.035em]">
              {locale === "en" ? cap.en : cap.pt}
            </span>
            <span className="col-start-2 mt-2 flex flex-col gap-1 md:col-start-3 md:mt-0 md:pt-1.5">
              <span className="text-ink-2">{locale === "en" ? cap.noteEn : cap.notePt}</span>
              <span className="label text-ink-3">{cap.tools}</span>
            </span>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

export function Toolkit({ level = "h3" }: { level?: "h2" | "h3" }) {
  const { locale } = useLanguage()
  const H = level
  return (
    <div>
      <H className="label mb-4 text-ink-3">{c("toolkit", locale)}</H>
      <ul className="text-[length:var(--step-1)] leading-[1.45] tracking-[-0.015em]">
        {TOOLKIT.map((t) => (
          <li key={t} className="border-t border-line py-1.5">
            {t}
          </li>
        ))}
      </ul>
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

export function AboutLinks() {
  const { locale } = useLanguage()
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2">
      <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 font-medium">
        <Roll>{c("fullAbout", locale)}</Roll>
        <span className="text-signal">
          <SwapArrow dir="right" />
        </span>
      </Link>
      <Link href="/bio" className="group inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-ink">
        <Roll>{c("bio", locale)}</Roll>
        <SwapArrow dir="right" />
      </Link>
    </div>
  )
}

export function Highlights({ level = "h3", limit }: { level?: "h2" | "h3"; limit?: number }) {
  const { locale } = useLanguage()
  const H = level
  const items = limit ? HIGHLIGHTS.slice(0, limit) : HIGHLIGHTS
  return (
    <div className="grid-12 gap-y-6">
      <H className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-3">{c("highlights", locale)}</H>
      <ol className="col-span-4 grid gap-x-[var(--gutter)] md:col-span-8 md:grid-cols-2 lg:col-span-9">
        {items.map((h, i) => (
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

export function Now({ experience, level = "h3" }: { experience: Experience; level?: "h2" | "h3" }) {
  const { locale } = useLanguage()
  const H = level
  const points = getLocalizedText(experience.description, locale).split("\n").filter(Boolean)
  return (
    <div className="grid-12 gap-y-6">
      <H className="label col-span-4 flex items-center gap-2 text-ink-3 md:col-span-8 lg:col-span-3">
        <span aria-hidden className="size-1.5 bg-signal" />
        {c("now", locale)}
      </H>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <p className="headline text-[length:var(--step-2)]">
          {getLocalizedText(experience.role, locale)}, {experience.company}
        </p>
        <p className="label mt-2 text-ink-3">
          {experience.year.replace(/Present/g, c("present", locale))} · {experience.location}
        </p>
        <ul className="mt-6 grid gap-x-[var(--gutter)] gap-y-4 md:grid-cols-2">
          {points.map((pt, i) => (
            <li key={i} className="border-t border-line pt-3 text-ink-2">
              {pt}
            </li>
          ))}
        </ul>
        {experience.tech?.length > 0 && <p className="label mt-6 text-ink-3">{experience.tech.join(" · ")}</p>}
      </div>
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
