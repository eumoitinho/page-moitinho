"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { hostname, pad } from "@/lib/projects"
import { SwapArrow } from "@/components/ui-icons"
import type { Project } from "@/types/portfolio"

/**
 * Typographic index of every project. On fine pointers, a preview of the
 * hovered project trails the cursor with a spring; on touch, each row
 * carries a small inline thumbnail instead.
 */
export function ArchiveIndex({ projects, selectedIds }: { projects: Project[]; selectedIds: string[] }) {
  const { locale } = useLanguage()
  const reduce = useReducedMotion()
  const [active, setActive] = useState<Project | null>(null)
  const [fine, setFine] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 })

  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches)
  }, [])

  return (
    <div className="relative">
      <div className="label grid-12 border-b border-ink pb-2 text-ink-3" aria-hidden>
        <span className="col-span-1">No.</span>
        <span className="col-span-3 md:col-span-4 lg:col-span-5">{c("projects", locale)}</span>
        <span className="hidden md:col-span-2 md:block lg:col-span-3">{c("type", locale)}</span>
        <span className="hidden lg:col-span-2 lg:block">URL</span>
        <span className="hidden md:col-span-1 md:block md:text-right">{c("year", locale)}</span>
      </div>

      <ol
        onPointerMove={(e) => {
          if (!fine) return
          x.set(e.clientX)
          y.set(e.clientY)
          // first entry: place the preview under the cursor instead of flying in from 0,0
          if (!active) {
            sx.jump(e.clientX)
            sy.jump(e.clientY)
          }
        }}
        onPointerLeave={() => setActive(null)}
      >
        {projects.map((p, i) => {
          const title = getLocalizedText(p.title, locale).split(" | ")[0]
          const selected = selectedIds.includes(p.id)
          return (
            <li key={p.id} className="border-b border-line">
              <Link
                href={`/work/${p.id}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(p)}
                onFocus={() => setActive(null)}
                className="group grid-12 min-h-14 items-center py-3 transition-colors duration-300 hover:text-ink focus-visible:bg-paper-2"
              >
                <span className="label col-span-1 flex items-center gap-2 text-ink-3">
                  <span
                    aria-hidden
                    className="inline-block h-px w-0 bg-signal transition-[width] duration-300 ease-[var(--ease-out)] group-hover:w-3"
                  />
                  {pad(i + 1)}
                </span>
                <span className="col-span-3 flex items-center justify-between gap-3 md:col-span-4 lg:col-span-5">
                  <span className="truncate text-[length:clamp(1.125rem,0.9rem+1vw,1.75rem)] font-medium tracking-[-0.025em] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1.5">
                    {title}
                    {selected && (
                      <span className="label ml-2 align-middle text-signal" title="Selected work">
                        ●
                      </span>
                    )}
                  </span>
                  <span className="relative block aspect-[16/10] w-16 shrink-0 overflow-hidden bg-paper-2 md:hidden">
                    <Image src={p.image} alt="" fill sizes="64px" className="object-cover object-top" />
                  </span>
                </span>
                <span className="label hidden text-ink-2 md:col-span-2 md:block lg:col-span-3">{p.type}</span>
                <span className="label hidden truncate text-ink-3 lg:col-span-2 lg:block">{hostname(p.url)}</span>
                <span className="label hidden items-center justify-end gap-3 text-ink-2 md:col-span-1 md:flex">
                  {p.year ?? "·"}
                  <SwapArrow />
                </span>
              </Link>
            </li>
          )
        })}
      </ol>

      {fine && (
        <m.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[min(26vw,380px)] lg:block"
          style={{ x: sx, y: sy, translateX: "2.5rem", translateY: "-50%" }}
        >
          <AnimatePresence mode="popLayout">
            {active && (
              <m.div
                key={active.id}
                className="frame overflow-hidden"
                initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
                animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
                exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
                transition={{ duration: 0.45, ease: [0.77, 0, 0.18, 1] }}
              >
                <div className="relative aspect-[16/10]">
                  <Image src={active.image} alt="" fill sizes="380px" className="object-cover object-top" />
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </m.div>
      )}
    </div>
  )
}
