"use client"

import { useEffect, useRef } from "react"

/**
 * A small label that trails the pointer over elements marked with
 * `data-cursor="View"` (or any text). The system cursor stays visible;
 * the label only adds context. Fine pointers only, off for reduced motion.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!fine.matches || reduce.matches) return

    let tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      raf = 0,
      visible = false

    const loop = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      el.style.transform = `translate3d(${x + 14}px, ${y + 14}px, 0)`
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) raf = requestAnimationFrame(loop)
      else raf = 0
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (!visible) {
        x = tx
        y = ty
      }
      const target = (e.target as Element | null)?.closest?.("[data-cursor]")
      const label = target?.getAttribute("data-cursor")
      if (label) {
        if (el.textContent !== label) el.textContent = label
        if (!visible) {
          el.dataset.visible = "true"
          visible = true
        }
        kick()
      } else if (visible) {
        el.dataset.visible = "false"
        visible = false
      }
    }
    const onLeave = () => {
      el.dataset.visible = "false"
      visible = false
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      data-visible="false"
      className="label pointer-events-none fixed left-0 top-0 z-[80] bg-ink px-2 py-1 text-paper opacity-0 transition-opacity duration-200 data-[visible=true]:opacity-100"
    />
  )
}
