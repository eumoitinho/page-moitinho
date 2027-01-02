"use client"

import { Fragment } from "react"
import Link from "next/link"
import { m, useReducedMotion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { MaskLines, EASE_OUT } from "@/components/motion/primitives"
import { ArrowDown, Roll, SwapArrow } from "@/components/ui-icons"
import type { PersonalInfo } from "@/types/portfolio"

/* Indent per line, in grid columns (desktop). Gives the stack a poster rhythm. */
const INDENT = [0, 4, 0, 3]

function TitleLine({ line, indent }: { line: string; indent: number }) {
  return (
    <span className="block" style={{ paddingLeft: `calc(var(--hero-col) * ${indent})` }}>
      {line.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {word === "&" ? <span className="text-signal">&amp;</span> : word}
        </Fragment>
      ))}
    </span>
  )
}

export function Hero({ personalInfo }: { personalInfo: PersonalInfo }) {
  const { locale } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section
      aria-labelledby="hero-title"
      className="shell flex min-h-[100svh] flex-col pb-[var(--space-md)] pt-[calc(3.5rem+var(--space-sm))]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <p className="text-[length:var(--step-1)] font-medium leading-[1.1] tracking-[-0.025em]">{c("role", locale)}</p>
        {personalInfo.availableForWork && (
          <p className="flex items-center gap-2 text-ink-2">
            <span aria-hidden className="size-1.5 bg-signal" />
            {c("available", locale)}
          </p>
        )}
      </div>

      <h1 id="hero-title" className="display hero-type my-auto py-[var(--space-md)]">
        <span className="sr-only">João Moitinho, {c("role", locale)}. </span>
        <MaskLines
          delay={0.15}
          stagger={0.08}
          lines={c("heroLines", locale).map((line, i) => (
            <TitleLine key={i} line={line} indent={INDENT[i] ?? 0} />
          ))}
        />
      </h1>

      <m.div
        className="grid-12 items-end gap-y-6"
        // transform only: this block holds the LCP text, it must paint before hydration
        initial={reduce ? false : { y: 16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: EASE_OUT }}
      >
        <p className="lead col-span-4 max-w-[34ch] text-ink-2 md:col-span-5 lg:col-span-5">{c("heroSub", locale)}</p>

        <div className="col-span-4 flex flex-wrap items-center gap-x-8 gap-y-3 md:col-span-3 md:justify-end lg:col-span-5 lg:col-start-8">
          <Link href="#work" className="group inline-flex min-h-11 items-center gap-2 text-[length:var(--step-1)] font-medium tracking-[-0.02em]">
            <span className="link-draw">{c("viewWork", locale)}</span>
            <ArrowDown className="size-[0.9em] transition-transform duration-300 group-hover:translate-y-0.5" />
          </Link>
          <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-ink">
            <Roll>{c("aboutResume", locale)}</Roll>
            <SwapArrow dir="right" />
          </Link>
        </div>
      </m.div>
    </section>
  )
}
