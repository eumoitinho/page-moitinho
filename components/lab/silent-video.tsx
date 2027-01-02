"use client"

import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"

/** Muted loop that downloads and plays only while on screen. With reduced motion it stays on the poster, with controls. */
export function SilentVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.controls = !!reduce
    if (reduce) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => (el.controls = true)) // autoplay refused, e.g. low power mode
        else el.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  return <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" className={className} />
}
