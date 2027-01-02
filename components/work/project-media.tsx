"use client"

import { ViewTransition } from "react"
import Image from "next/image"
import { hostname } from "@/lib/projects"

/**
 * Screenshot presented as an editorial object: hairline frame, minimal
 * browser chrome, image cropped from the top. Every cover is a 16:9 still,
 * captured without banners or dialogs.
 */
export function ProjectMedia({
  id,
  src,
  alt,
  url,
  sizes,
  priority = false,
  aspect = "aspect-[16/9]",
  chrome = true,
  hovered = false,
}: {
  id: string
  src: string
  alt: string
  url?: string
  sizes: string
  priority?: boolean
  aspect?: string
  chrome?: boolean
  hovered?: boolean
}) {
  return (
    <ViewTransition name={`project-${id}`}>
      <div className="frame overflow-hidden">
        {chrome && (
          <div className="frame-bar" aria-hidden>
            <span className="flex gap-1.5">
              <i />
              <i />
              <i />
            </span>
            <span className="label truncate">{hostname(url ?? "") || "·"}</span>
          </div>
        )}
        <div className={`relative ${aspect} overflow-hidden bg-paper-2`}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-out)] ${
              hovered ? "scale-[1.025]" : "scale-100"
            }`}
          />
        </div>
      </div>
    </ViewTransition>
  )
}
