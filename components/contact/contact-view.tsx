"use client"

import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { CONTACT } from "@/lib/site"
import { MaskLines } from "@/components/motion/primitives"
import { SwapArrow } from "@/components/ui-icons"
import type { Social } from "@/types/portfolio"

export function ContactView({ socials }: { socials: Social[] }) {
  const { locale } = useLanguage()
  const channels = [
    { name: "Email", handle: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { name: "WhatsApp", handle: CONTACT.phoneLabel, href: CONTACT.whatsapp },
    ...socials.map((s) => ({ name: s.name, handle: s.handle, href: s.url })),
  ]

  return (
    <div className="shell pb-[var(--space-lg)] pt-[calc(3.5rem+var(--space-lg))]">
      <p className="label mb-[var(--space-md)] text-ink-3">04 — {c("letsTalk", locale)}</p>
      <h1 className="display text-[length:var(--step-4)]">
        <MaskLines lines={[...c("footerLines", locale)]} />
      </h1>

      <ul className="mt-[var(--space-lg)] border-b border-line">
        {channels.map((ch, i) => (
          <li key={ch.name} className="border-t border-line">
            <a
              href={ch.href}
              target={ch.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group grid-12 min-h-16 items-center py-4 transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              <span className="label col-span-1 text-ink-3 group-hover:text-paper/60">{String(i + 1).padStart(2, "0")}</span>
              <span className="col-span-3 text-[length:var(--step-2)] font-medium tracking-[-0.035em] md:col-span-3 lg:col-span-4">
                {ch.name}
              </span>
              <span className="label col-span-2 col-start-2 truncate text-ink-2 group-hover:text-paper/80 md:col-span-3 md:col-start-auto lg:col-span-6">
                {ch.handle}
              </span>
              <span className="col-span-1 flex justify-end">
                <SwapArrow />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
