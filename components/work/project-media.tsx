"use client"

import { ViewTransition, useState } from "react"
import Image from "next/image"
import { hostname } from "@/lib/projects"

/**
 * Screenshot presented as an editorial object: hairline frame, minimal
 * browser chrome, image cropped from the top. If the project has a scroll
 * GIF, it is only requested on the first hover (desktop), then plays on hover.
 */
export function ProjectMedia({
  id,
  src,
  gif,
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
  gif?: string
  alt: string
  url?: string
  sizes: string
  priority?: boolean
  aspect?: string
  chrome?: boolean
  hovered?: boolean
}) {
  const [gifRequested, setGifRequested] = useState(false)
  if (hovered && gif && !gifRequested) setGifRequested(true)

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
          {gif && gifRequested && (
            // eslint-disable-next-line @next/next/no-img-element -- animated GIF, served as-is
            <img
              src={gif}
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </div>
      </div>
    </ViewTransition>
  )
}
