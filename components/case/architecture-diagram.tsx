"use client"

import { m, useReducedMotion } from "framer-motion"
import type { CaseStudy } from "@/types/portfolio"

type Tier = NonNullable<CaseStudy["architecture"]>[number]

/** Horizontal bus that joins the centres of an n-node tier. */
function Bus({ n, position }: { n: number; position: "top" | "bottom" }) {
  if (n < 2) return null
  const inset = `${100 / (2 * n)}%`
  return (
    <span
      aria-hidden
      className={`absolute h-px bg-ink ${position === "top" ? "top-0" : "bottom-0"}`}
      style={{ left: inset, right: inset }}
    />
  )
}

function Connector({ from, to, index }: { from: number; to: number; index: number }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative h-12" aria-hidden>
      <Bus n={from} position="top" />
      <Bus n={to} position="bottom" />
      <m.span
        className="absolute left-1/2 top-0 h-full w-px origin-top bg-ink"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.15 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* data pulse travelling down the spine */}
      <span
          className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 bg-signal motion-reduce:hidden motion-safe:animate-[pulse-down_2.4s_var(--ease-in-out)_infinite]"
          style={{ animationDelay: `${index * 0.35}s` }}
        />
    </div>
  )
}

export function ArchitectureDiagram({ tiers, caption }: { tiers: Tier[]; caption: string }) {
  const reduce = useReducedMotion()
  return (
    <figure className="frame p-[clamp(1rem,0.6rem+2vw,2rem)]">
      <figcaption className="label mb-6 flex justify-between text-ink-3">
        <span>{caption}</span>
        <span>
          {tiers.length} tiers · {tiers.reduce((sum, t) => sum + t.length, 0)} nodes
        </span>
      </figcaption>
      {tiers.map((tier, i) => (
        <div key={i}>
          {i > 0 && <Connector from={tiers[i - 1].length} to={tier.length} index={i} />}
          <div
            className="grid gap-[var(--gutter)]"
            style={{ gridTemplateColumns: `repeat(${tier.length}, minmax(0, 1fr))` }}
          >
            {tier.map((node, j) => (
              <m.div
                key={node.label}
                className="relative border border-ink bg-paper px-[clamp(0.5rem,0.3rem+0.8vw,1rem)] py-3"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, delay: i * 0.12 + j * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="label block text-ink-3">
                  {String(i + 1).padStart(2, "0")}.{j + 1}
                </span>
                <span className="mt-1 block text-[length:clamp(0.875rem,0.8rem+0.4vw,1.125rem)] font-medium leading-tight tracking-[-0.015em]">
                  {node.label}
                </span>
                {node.detail && <span className="label mt-1 block normal-case tracking-normal text-ink-2">{node.detail}</span>}
              </m.div>
            ))}
          </div>
        </div>
      ))}
    </figure>
  )
}
