"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { ArrowDown, Roll, SwapArrow } from "@/components/ui-icons"
import { SignatureHero } from "@/components/layout/signature"
import type { PersonalInfo } from "@/types/portfolio"

export function Hero({ personalInfo }: { personalInfo: PersonalInfo }) {
  const { locale } = useLanguage()

  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-x-clip"
    >
      <div className="shell flex min-h-[100svh] flex-col pb-[var(--space-md)] pt-[calc(3.5rem+var(--space-sm))]">
        <div className="my-auto py-[var(--space-md)] md:pl-[6%]">
          <SignatureHero className="h-auto w-[min(100%,calc((100svh-20rem)*1.76))]" />
        </div>

        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-4 md:col-span-5 lg:col-span-6">
            <h1 id="hero-title" className="text-[length:var(--step-1)] font-medium leading-[1.2] tracking-[-0.025em]">
              <span className="sr-only">João Moitinho, </span>
              {c("role", locale)}
            </h1>
            <p className="lead mt-1 max-w-[40ch] text-ink-3">{c("heroSub", locale)}</p>
            {personalInfo.availableForWork && (
              <p className="mt-4 flex items-center gap-2 text-ink-2">
                <span aria-hidden className="size-1.5 bg-signal" />
                {c("available", locale)}
              </p>
            )}
          </div>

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
        </div>
      </div>
    </section>
  )
}
