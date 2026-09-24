"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { CONTACT, RESUMES } from "@/lib/site"
import { MaskLines, Magnetic } from "@/components/motion/primitives"
import { Roll, SwapArrow } from "@/components/ui-icons"
import { SOCIALS } from "./socials"

function LocalTime() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: CONTACT.timeZone,
      timeZoneName: "short",
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return <span suppressHydrationWarning>{time ?? "··:··"}</span>
}

function CopyEmail() {
  const { locale } = useLanguage()
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="label min-h-11 border border-line px-3 transition-colors hover:border-ink"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(CONTACT.email)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1600)
        } catch {
          window.location.href = `mailto:${CONTACT.email}`
        }
      }}
    >
      <span aria-live="polite">{copied ? c("copied", locale) : c("copyEmail", locale)}</span>
    </button>
  )
}

export function SiteFooter() {
  const { locale } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="scheme-invert relative">
      <div className="shell flex min-h-[92svh] flex-col justify-between pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[var(--space-xl)]">
        <div>
          <p className="label mb-[var(--space-md)] flex items-center gap-3 text-ink-3">
            <span className="inline-block size-1.5 bg-signal" aria-hidden />
            {c("letsTalk", locale)}
          </p>
          <h2 className="display text-[length:var(--step-4)]">
            <MaskLines onView lines={[...c("footerLines", locale)]} />
          </h2>

          <div className="mt-[var(--space-lg)] flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${CONTACT.email}`}
                className="group inline-flex items-center gap-3 text-[length:clamp(1.5rem,1rem+2.6vw,3.25rem)] font-medium tracking-[-0.035em]"
              >
                <span className="link-draw">{CONTACT.email}</span>
                <span className="text-signal">
                  <SwapArrow />
                </span>
              </a>
            </Magnetic>
            <CopyEmail />
          </div>
        </div>

        <div className="mt-[var(--space-xl)]">
          <div className="grid-12 gap-y-8 border-t border-line pt-6">
            <div className="col-span-2 md:col-span-2 lg:col-span-3">
              <p className="label mb-3 text-ink-3">{c("elsewhere", locale)}</p>
              <ul className="space-y-1">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-8 items-center gap-2">
                      <Roll>{s.name}</Roll>
                      <SwapArrow />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-2 lg:col-span-3">
              <p className="label mb-3 text-ink-3">Resume</p>
              <ul className="space-y-1">
                {(["en", "pt"] as const).map((l) => (
                  <li key={l}>
                    <a href={RESUMES[l].href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-8 items-center gap-2">
                      <Roll>{RESUMES[l].label}</Roll>
                      <SwapArrow />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-8 items-center gap-2">
                    <Roll>WhatsApp</Roll>
                    <SwapArrow />
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-2 lg:col-span-3">
              <p className="label mb-3 text-ink-3">{c("localTime", locale)}</p>
              <p className="tabular-nums">
                <LocalTime />
              </p>
              <p className="text-ink-2">{CONTACT.city}</p>
            </div>
            <div className="col-span-2 md:col-span-2 lg:col-span-3 lg:text-right">
              <a href="#top" className="group label inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-ink">
                <Roll>{c("backToTop", locale)}</Roll>
                <span aria-hidden>↑</span>
              </a>
            </div>
          </div>

          <div className="mt-[var(--space-lg)] flex flex-col gap-2 overflow-hidden md:flex-row md:items-end md:justify-between">
            <p aria-hidden className="display select-none text-[length:clamp(3rem,15.5vw,17rem)] leading-[0.78] text-ink">
              Moitinho
            </p>
            <p className="label text-ink-3 md:pb-2 md:text-right">
              © {year} João Moitinho
              <br />
              {c("rights", locale)}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
