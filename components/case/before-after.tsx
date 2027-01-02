"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { ClipReveal } from "@/components/motion/primitives"
import type { Comparison } from "@/types/portfolio"

export function BeforeAfter({ comparison, title }: { comparison: Comparison; title: string }) {
  const { locale } = useLanguage()

  return (
    <section aria-labelledby="sec-before-after" className="shell pb-[var(--space-xl)]">
      <h2 id="sec-before-after" className="label mb-4 text-ink-3">
        {c("beforeAfter", locale)}
      </h2>

      <div className="grid gap-x-[var(--gutter)] gap-y-6 md:grid-cols-2">
        {[comparison.before, comparison.after].map((side) => {
          const label = getLocalizedText(side.label, locale)
          return (
            <figure key={side.image}>
              <ClipReveal>
                <div className="frame relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={side.image}
                    alt={`${title}. ${label}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </ClipReveal>
              <figcaption className="label mt-3 text-ink-2">{label}</figcaption>
            </figure>
          )
        })}
      </div>

      <dl className="mt-[var(--space-lg)]">
        {comparison.changes.map((change) => {
          const aspect = getLocalizedText(change.aspect, locale)
          return (
            <div key={aspect} className="grid-12 gap-y-2 border-t border-line py-4">
              <dt className="label col-span-4 text-ink-3 md:col-span-2 lg:col-span-2">{aspect}</dt>
              <dd className="col-span-4 text-ink-2 md:col-span-3 lg:col-span-5">
                <span className="sr-only">{c("before", locale)}: </span>
                {getLocalizedText(change.before, locale)}
              </dd>
              <dd className="col-span-4 md:col-span-3 lg:col-span-5">
                <span className="sr-only">{c("after", locale)}: </span>
                {getLocalizedText(change.after, locale)}
              </dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
