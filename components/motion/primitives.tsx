"use client"

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react"
import {
  animate,
  m,
  useInView,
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
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.8, ease: EASE_OUT } },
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
      initial={reduce ? false : "hidden"}
      custom={stagger}
      variants={lineParent}
      transition={{ delayChildren: delay }}
      {...trigger}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
          <m.span className={`block ${lineClassName ?? ""}`} variants={lineChild}>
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
  y = 24,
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
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
    >
      {children}
    </Comp>
  )
}

/* ── Clip-path reveal for images ────────────────────────────── */

export function ClipReveal({
  children,
  className,
  from = "bottom",
  delay = 0,
  style,
}: {
  children: ReactNode
  className?: string
  from?: "bottom" | "left" | "right"
  delay?: number
  style?: CSSProperties
}) {
  const reduce = useReducedMotion()
  const hidden =
    from === "left" ? "inset(0 100% 0 0)" : from === "right" ? "inset(0 0 0 100%)" : "inset(100% 0 0 0)"
  return (
    <m.div
      className={className}
      style={style}
      initial={reduce ? false : { clipPath: hidden }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.05, delay, ease: [0.77, 0, 0.18, 1] }}
    >
      {children}
    </m.div>
  )
}

/* ── Count up once in view ──────────────────────────────────── */

export function CountUp({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || !inView) return
    if (reduce) {
      el.textContent = `${to}${suffix}`
      return
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: EASE_OUT,
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, reduce, to, suffix])

  return (
    <span ref={ref} className={className}>
      {`${to}${suffix}`}
    </span>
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
