"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { SwapArrow } from "@/components/ui-icons"

export default function NotFound() {
  const { locale } = useLanguage()

  return (
    <main className="shell flex min-h-[100svh] flex-col justify-between py-[var(--space-md)]">
      <Link href="/" className="text-[0.95rem] font-semibold tracking-[-0.03em]">
        João Moitinho
      </Link>
      <div>
        <p className="label mb-4 text-ink-3">Error — 404</p>
        <h1 className="display text-[length:clamp(6rem,30vw,26rem)] leading-[0.8]">
          4<span className="text-signal">0</span>4
        </h1>
        <div className="grid-12 mt-[var(--space-md)] items-end gap-y-6 border-t border-line pt-4">
          <p className="lead col-span-4 md:col-span-5 lg:col-span-6">
            {c("notFound", locale)}. {c("notFoundBody", locale)}
          </p>
          <Link
            href="/"
            className="group col-span-4 inline-flex min-h-11 items-center gap-2 font-medium md:col-span-3 md:justify-end lg:col-span-6"
          >
            <span className="link-draw">{c("backHome", locale)}</span>
            <span className="text-signal">
              <SwapArrow dir="right" />
            </span>
          </Link>
        </div>
      </div>
    </main>
  )
}
