"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { AnimatePresence, m, useReducedMotion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { CONTACT, NAV, RESUMES } from "@/lib/site"
import { c } from "@/lib/copy"
import { pad } from "@/lib/projects"
import { EASE_OUT } from "@/components/motion/primitives"
import { LanguageSwitch, ThemeSwitch } from "./prefs"
import { SOCIALS } from "./socials"

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { locale } = useLanguage()
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key !== "Tab" || !panelRef.current) return
      // keep focus inside the dialog
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
      previous?.focus()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={c("menu", locale)}
          className="scheme-invert fixed inset-0 z-[60] flex flex-col"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.77, 0, 0.18, 1] }}
        >
          <div className="shell flex h-14 items-center justify-between">
            <span className="text-[0.95rem] font-semibold tracking-[-0.03em]">João Moitinho</span>
            <button ref={closeRef} type="button" onClick={onClose} className="label flex min-h-11 items-center gap-2">
              <span aria-hidden className="relative block size-3">
                <span className="absolute inset-x-0 top-1/2 h-px rotate-45 bg-current" />
                <span className="absolute inset-x-0 top-1/2 h-px -rotate-45 bg-current" />
              </span>
              {c("close", locale)}
            </button>
          </div>

          <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
            <ul>
              {[{ id: "home", href: "/", en: "Home", pt: "Início" }, ...NAV].map((item, i) => (
                <li key={item.id} className="overflow-hidden border-b border-line first:border-t">
                  <m.div
                    initial={reduce ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.7, delay: 0.25 + i * 0.05, ease: EASE_OUT }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <span className="display text-[length:clamp(2.75rem,13vw,6rem)]">{item[locale]}</span>
                      <span className="label text-ink-3">{pad(i)}</span>
                    </Link>
                  </m.div>
                </li>
              ))}
            </ul>
          </nav>

          <m.div
            className="shell grid gap-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <a href={`mailto:${CONTACT.email}`} className="text-[1.35rem] font-medium tracking-[-0.02em] underline decoration-1 underline-offset-4">
              {CONTACT.email}
            </a>
            <div className="label flex flex-wrap gap-x-5 gap-y-2 text-ink-2">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="min-h-6 hover:text-ink">
                  {s.name} ↗
                </a>
              ))}
              <a href={RESUMES[locale].href} target="_blank" rel="noopener noreferrer" className="min-h-6 hover:text-ink">
                {RESUMES[locale].label} ↗
              </a>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-4">
              <LanguageSwitch />
              <ThemeSwitch />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
