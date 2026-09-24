"use client"

import { Fragment, useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { MaskLines, EASE_OUT } from "@/components/motion/primitives"
import { ArrowDown, Roll, SwapArrow } from "@/components/ui-icons"
import type { PersonalInfo } from "@/types/portfolio"

/* Indent per line, in grid columns (desktop). Gives the stack a poster rhythm. */
const INDENT = [0, 4, 0, 3]
const SPEC = ["H1 · 600 · wdth 82", "−0.045em · lh 0.86", "Instrument Sans", "var(--step-display)"]

const SPRING = { stiffness: 170, damping: 24, mass: 0.7 }

type Rect = { x: number; y: number; w: number; h: number }

function TitleLines({
  lines,
  spec,
  targetRef,
}: {
  lines: readonly string[]
  spec?: boolean
  targetRef?: React.Ref<HTMLSpanElement>
}) {
  return (
    <MaskLines
      delay={0.15}
      stagger={0.08}
      lines={lines.map((line, i) => {
        const words = line.split(" ")
        const content =
          i === 0 ? (
            // the last word of line one is where the frame rests
            <>
              {words.slice(0, -1).join(" ")}
              {words.length > 1 ? " " : ""}
              <span ref={spec ? undefined : targetRef} data-hero-target={spec ? undefined : ""}>
                {words[words.length - 1]}
              </span>
            </>
          ) : (
            words.map((word, j) => (
              <Fragment key={j}>
                {j > 0 && " "}
                {word === "&" && !spec ? <span className="text-signal">&amp;</span> : word}
              </Fragment>
            ))
          )
        return (
          <span
            className="block"
            style={{ paddingLeft: `calc(var(--hero-col) * ${INDENT[i] ?? 0})` }}
          >
            <span className={`relative inline-block ${spec ? "spec-line" : ""}`}>
              {content}
              {spec && (
                <span className="label absolute -top-[1.4em] right-0 whitespace-nowrap text-signal [-webkit-text-stroke:0]">
                  {SPEC[i]}
                </span>
              )}
            </span>
          </span>
        )
      })}
    />
  )
}

export function Hero({ personalInfo }: { personalInfo: PersonalInfo }) {
  const { locale } = useLanguage()
  const reduce = useReducedMotion()
  const lines = c("heroLines", locale)

  const stageRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<HTMLSpanElement>(null)
  const sizeRef = useRef<HTMLSpanElement>(null)
  const posRef = useRef<HTMLSpanElement>(null)
  const idle = useRef<Rect>({ x: 0, y: 0, w: 0, h: 0 })
  const hovering = useRef(false)
  const dragging = useRef(false)
  const [finePointer, setFinePointer] = useState(true)
  const [ready, setReady] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const w = useMotionValue(0)
  const h = useMotionValue(0)
  const sw = useMotionValue(0)
  const sh = useMotionValue(0)
  const sx = useSpring(x, SPRING)
  const sy = useSpring(y, SPRING)
  const swid = useSpring(w, SPRING)
  const shei = useSpring(h, SPRING)

  const clipPath = useTransform([sx, sy, swid, shei, sw, sh], (v: number[]) => {
    const [lx, ly, lw, lh, W, H] = v
    const top = Math.max(0, ly)
    const left = Math.max(0, lx)
    const right = Math.max(0, W - lx - lw)
    const bottom = Math.max(0, H - ly - lh)
    return `inset(${top}px ${right}px ${bottom}px ${left}px)`
  })

  // Readouts update the DOM directly — no React re-render per frame.
  const writeSize = () => {
    if (sizeRef.current) sizeRef.current.textContent = `W ${Math.round(swid.get())}  H ${Math.round(shei.get())}`
  }
  useMotionValueEvent(swid, "change", writeSize)
  useMotionValueEvent(shei, "change", writeSize)
  const writePos = () => {
    if (posRef.current)
      posRef.current.textContent = `X ${String(Math.max(0, Math.round(sx.get()))).padStart(4, "0")}  Y ${String(Math.max(0, Math.round(sy.get()))).padStart(4, "0")}`
  }
  useMotionValueEvent(sx, "change", writePos)
  useMotionValueEvent(sy, "change", writePos)

  const setTarget = useCallback(
    (r: Rect, instant = false) => {
      x.set(r.x)
      y.set(r.y)
      w.set(r.w)
      h.set(r.h)
      if (instant) {
        sx.jump(r.x)
        sy.jump(r.y)
        swid.jump(r.w)
        shei.jump(r.h)
      }
    },
    [x, y, w, h, sx, sy, swid, shei],
  )

  const measure = useCallback(
    (instant = false) => {
      const stage = stageRef.current
      const target = targetRef.current
      if (!stage || !target) return
      const s = stage.getBoundingClientRect()
      const t = target.getBoundingClientRect()
      // vertical metrics from the line box (inline spans report the taller content area)
      const line = (target.parentElement ?? target).getBoundingClientRect()
      sw.set(s.width)
      sh.set(s.height)
      const pad = Math.max(6, line.height * 0.07)
      idle.current = { x: t.left - s.left - pad, y: line.top - s.top - pad, w: t.width + pad * 2, h: line.height + pad * 2 }
      if (!hovering.current && !dragging.current) setTarget(idle.current, instant)
    },
    [setTarget, sw, sh],
  )

  useEffect(() => {
    setFinePointer(window.matchMedia("(hover: hover) and (pointer: fine)").matches)
    let raf = requestAnimationFrame(() => measure(true))
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => measure(true))
    })
    if (stageRef.current) ro.observe(stageRef.current)
    document.fonts?.ready.then(() => measure(true))
    // reveal the frame once the title has landed; measure again without intro transforms
    const id = window.setTimeout(() => {
      measure(true)
      setReady(true)
    }, reduce ? 0 : 1150)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.clearTimeout(id)
    }
  }, [measure, reduce, locale])

  // Touch / coarse pointers: the frame tours the lines by itself until touched.
  useEffect(() => {
    if (finePointer || reduce || !ready) return
    const stage = stageRef.current
    if (!stage) return
    const lineEls = Array.from(stage.querySelectorAll<HTMLElement>("h1 .inline-block"))
    let i = 0
    const id = window.setInterval(() => {
      if (dragging.current || hovering.current) return
      i = (i + 1) % (lineEls.length + 1)
      if (i === lineEls.length) return setTarget(idle.current)
      const s = stage.getBoundingClientRect()
      const r = lineEls[i].getBoundingClientRect()
      setTarget({ x: r.left - s.left - 6, y: r.top - s.top - 3, w: r.width + 12, h: r.height + 6 })
    }, 2600)
    return () => window.clearInterval(id)
  }, [finePointer, reduce, ready, setTarget])

  const lensAt = (clientX: number, clientY: number) => {
    const stage = stageRef.current
    if (!stage) return
    const s = stage.getBoundingClientRect()
    const lw = Math.min(s.width * 0.42, 520)
    const lh = (idle.current.h || 120) * 1.02
    setTarget({ x: clientX - s.left - lw / 2, y: clientY - s.top - lh / 2, w: lw, h: lh })
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" || e.pointerType === "pen") {
      hovering.current = true
      lensAt(e.clientX, e.clientY)
    } else if (dragging.current) {
      lensAt(e.clientX, e.clientY)
    }
  }
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return
    hovering.current = false
    setTarget(idle.current)
  }
  const onFramePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return
    dragging.current = true
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
  }
  const onFramePointerUp = () => {
    dragging.current = false
  }

  const currently = `${getLocalizedText(personalInfo.currentRole, locale)} ${c("at", locale)} ${personalInfo.currentCompany}`

  return (
    <section
      aria-labelledby="hero-title"
      className="shell relative flex min-h-[100svh] flex-col pb-[var(--space-md)] pt-[calc(3.5rem+var(--space-sm))]"
    >
      {/* Identity row */}
      <m.div
        className="grid-12 gap-y-3 border-b border-line pb-3"
        initial={reduce ? false : { y: -8 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
      >
        <p className="col-span-4 text-[length:var(--step-1)] font-medium leading-[1.1] tracking-[-0.025em] md:col-span-4 lg:col-span-5">
          {c("role", locale)} <span className="text-ink-3">/</span> {c("roleAlt", locale)}
        </p>
        <p className="label col-span-4 text-ink-2 md:col-span-4 lg:col-span-4 lg:col-start-6">
          <span className="text-ink-3">{c("currently", locale)} — </span>
          {currently}
        </p>
        <p className="label col-span-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-2 md:col-span-8 lg:col-span-3 lg:block lg:text-right">
          <span className="block">{personalInfo.location.split(",")[0]}, BR</span>
          {personalInfo.availableForWork && (
            <span className="flex items-center gap-1.5 lg:justify-end">
              <span className="relative inline-flex size-1.5" aria-hidden>
                <span className="absolute inset-0 animate-ping bg-signal opacity-60 motion-reduce:hidden" />
                <span className="relative size-1.5 bg-signal" />
              </span>
              {c("available", locale)}
            </span>
          )}
        </p>
      </m.div>

      {/* Stage: final type + spec layer + selection frame */}
      <div
        ref={stageRef}
        className="relative my-auto py-[var(--space-md)] [touch-action:pan-y]"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <h1
          id="hero-title"
          className="display hero-type"
        >
          <span className="sr-only">João Moitinho — {c("role", locale)}. </span>
          <TitleLines lines={lines} targetRef={targetRef} />
        </h1>

        <m.div
          aria-hidden
          className="spec-layer display hero-type pointer-events-none absolute inset-0 py-[var(--space-md)]"
          style={{ clipPath }}
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <TitleLines lines={lines} spec />
        </m.div>

        <m.div
          aria-hidden
          className="absolute left-0 top-0 z-10 border border-signal [touch-action:none]"
          style={{ x: sx, y: sy, width: swid, height: shei }}
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          onPointerDown={onFramePointerDown}
          onPointerUp={onFramePointerUp}
          onPointerCancel={onFramePointerUp}
        >
          {/* handles */}
          {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
            <span key={pos} className={`absolute size-2 border border-signal bg-paper ${pos}`} />
          ))}
          <span
            ref={sizeRef}
            className="label absolute -top-6 left-0 whitespace-pre bg-signal px-1.5 py-0.5 text-signal-ink"
          />
          <span ref={posRef} className="label absolute -top-6 right-0 hidden whitespace-pre text-signal md:block" />
        </m.div>
      </div>

      {/* Sub + actions */}
      <m.div
        className="grid-12 items-end gap-y-6"
        // transform only: this block holds the LCP text, it must paint before hydration
        initial={reduce ? false : { y: 16 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: EASE_OUT }}
      >
        <p className="lead col-span-4 max-w-[34ch] text-ink-2 md:col-span-5 lg:col-span-5">{c("heroSub", locale)}</p>

        <div className="col-span-4 flex flex-wrap items-center gap-x-8 gap-y-3 md:col-span-3 md:justify-end lg:col-span-5 lg:col-start-8">
          <Link href="#work" className="group inline-flex min-h-11 items-center gap-2 text-[length:var(--step-1)] font-medium tracking-[-0.02em]">
            <span className="link-draw">{c("viewWork", locale)}</span>
            <ArrowDown className="size-[0.9em] transition-transform duration-300 group-hover:translate-y-0.5" />
          </Link>
          <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-ink">
            <Roll>{c("aboutResume", locale)}</Roll>
            <SwapArrow dir="right" />
          </Link>
        </div>

        <p className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-12">
          <span aria-hidden className="mr-2 inline-block text-signal">⌖</span>
          {finePointer ? c("heroHint", locale) : c("heroHintTouch", locale)}
        </p>
      </m.div>
    </section>
  )
}
