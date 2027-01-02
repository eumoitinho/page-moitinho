"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { ClipReveal, Reveal } from "@/components/motion/primitives"
import { SwapArrow } from "@/components/ui-icons"
import { SilentVideo } from "./silent-video"

/** Home page strip that leads to /lab: the feeder, the clock and the TV light. */
export function LabTeaser() {
  const { locale } = useLanguage()
  const frame = "relative aspect-[4/5] overflow-hidden bg-paper-2"
  return (
    <section aria-labelledby="lab-teaser" className="shell pb-[var(--space-lg)]">
      <Link href="/lab" className="group block border-t border-line pt-[var(--space-md)]">
        <div className="grid grid-cols-2 gap-[var(--gutter)] md:grid-cols-3">
          <ClipReveal className="col-span-2 md:col-span-1">
            <div className={`${frame} max-md:aspect-[4/3]`}>
              <Image src="/lab/clock-desk.webp" alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-[78%_center]" />
            </div>
          </ClipReveal>
          <ClipReveal delay={0.08}>
            <div className={frame}>
              <Image src="/lab/feeder-cat-45.webp" alt="" fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
            </div>
          </ClipReveal>
          <ClipReveal delay={0.16}>
            <div className={frame}>
              <SilentVideo src="/lab/tv.mp4" poster="/lab/tv-poster.webp" label="" className="size-full object-cover" />
            </div>
          </ClipReveal>
        </div>
        <Reveal className="mt-5 grid gap-x-[var(--gutter)] gap-y-2.5 md:grid-cols-3 md:items-baseline">
          <h2 id="lab-teaser" className="headline text-[length:var(--step-3)]">
            {c("lab", locale)}
          </h2>
          <p className="max-w-[46ch] text-ink-2">{c("labTeaser", locale)}</p>
          <p className="inline-flex min-h-11 items-center gap-2 font-medium md:justify-self-end">
            <span className="link-draw">{c("labSee", locale)}</span>
            <span className="text-signal">
              <SwapArrow dir="right" />
            </span>
          </p>
        </Reveal>
      </Link>
    </section>
  )
}
