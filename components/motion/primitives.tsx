"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion"

export const EASE_OUT = [0.16, 1, 0.3, 1] as const

/* ── Lines that slide up from behind a mask ─────────────────── */

const lineParent: Variants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
}
const lineChild: Variants = {
  hidden: { y: "140%" },
  show: (reduce: boolean) => ({ y: "0%", transition: { duration: reduce ? 0 : 0.8, ease: EASE_OUT } }),
}

export function MaskLines({
  lines,
  as: Tag = "span",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.07,
  onView = false,
}: {
  lines: ReactNode[]
  as?: "span" | "div"
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  /** Animate when scrolled into view instead of on mount. */
  onView?: boolean
}) {
  const reduce = useReducedMotion()
  const MotionTag = Tag === "div" ? m.div : m.span
  const trigger = onView
    ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } }
    : { animate: "show" }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      custom={reduce ? 0 : stagger}
      variants={lineParent}
      transition={{ delayChildren: reduce ? 0 : delay }}
      {...trigger}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden py-[0.16em] -my-[0.16em]">
          <m.span className={`block ${lineClassName ?? ""}`} variants={lineChild} custom={!!reduce}>
            {line}
          </m.span>
        </span>
      ))}
    </MotionTag>
  )
}

/* ── Fade + rise on view ────────────────────────────────────── */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  as = "div",
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: "div" | "li" | "section"
}) {
  const reduce = useReducedMotion()
  const Comp = as === "li" ? m.li : as === "section" ? m.section : m.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </Comp>
  )
}

/* ── Images: the frame opens while the picture settles into it ─ */

const IMAGE_EASE = [0.65, 0, 0.15, 1] as const

export function ClipReveal({
  children,
  className,
  from = "bottom",
  delay = 0,
}: {
  children: ReactNode
  className?: string
  from?: "bottom" | "left" | "right"
  delay?: number
}) {
  const reduce = useReducedMotion()
  const hidden =
    from === "left" ? "inset(0 101% 0 0)" : from === "right" ? "inset(0 0 0 101%)" : "inset(101% 0 0 0)"
  const transition = reduce ? { duration: 0 } : { duration: 0.95, delay, ease: IMAGE_EASE }
  return (
    <m.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      <m.div className="overflow-hidden" variants={{ hidden: { clipPath: hidden }, show: { clipPath: "inset(0% 0% 0% 0%)" } }} transition={transition}>
        <m.div variants={{ hidden: { scale: 1.1 }, show: { scale: 1 } }} transition={reduce ? transition : { ...transition, duration: 1.25 }}>
          {children}
        </m.div>
      </m.div>
    </m.div>
  )
}

/* ── Magnetic pull, very subtle, fine pointers only ─────────── */

export function Magnetic({ children, strength = 0.22 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 })
  const [enabled, setEnabled] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    setEnabled(window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce)
  }, [reduce])

  return (
    <m.span
      ref={ref}
      className="inline-block"
      style={enabled ? { x: sx, y: sy } : undefined}
      onPointerMove={(e) => {
        if (!enabled || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </m.span>
  )
}
