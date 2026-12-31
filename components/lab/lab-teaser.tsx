"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { SwapArrow } from "@/components/ui-icons"

/** Home page strip that leads to /lab. */
export function LabTeaser() {
  const { locale } = useLanguage()
  return (
    <section aria-labelledby="lab-teaser" className="shell pb-[var(--space-lg)]">
      <Link href="/lab" className="group grid-12 items-center gap-y-6 border-y border-line py-[var(--space-md)]">
        <div className="col-span-4 md:col-span-4 lg:col-span-5">
          <Image
            src="/lab/clock-faces.webp"
            alt=""
            width={838}
            height={163}
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            className="h-auto w-full"
          />
        </div>
        <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-7">
          <h2 id="lab-teaser" className="text-[length:var(--step-2)] font-medium leading-[1.05] tracking-[-0.035em]">
            {c("lab", locale)}
          </h2>
          <p className="mt-3 max-w-[56ch] text-ink-2">{c("labTeaser", locale)}</p>
          <p className="mt-4 inline-flex items-center gap-2 font-medium">
            <span className="link-draw">{c("labSee", locale)}</span>
            <span className="text-signal">
              <SwapArrow dir="right" />
            </span>
          </p>
        </div>
      </Link>
    </section>
  )
}
