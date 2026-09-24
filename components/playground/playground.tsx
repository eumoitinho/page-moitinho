"use client"

import { useRef } from "react"
import Image from "next/image"
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { pad } from "@/lib/projects"
import { ClipReveal, MaskLines } from "@/components/motion/primitives"
import { SwapArrow } from "@/components/ui-icons"
import type { Project } from "@/types/portfolio"

/* Freeform placement on the 12-col grid. Deliberately off-grid vertically. */
const LAYOUT = [
  { cls: "md:col-span-5 lg:col-span-5 lg:col-start-1", aspect: "aspect-[5/4]", speed: 0.4 },
  { cls: "md:col-span-3 lg:col-span-4 lg:col-start-8 md:mt-[var(--space-xl)]", aspect: "aspect-[4/5]", speed: -0.6 },
  { cls: "md:col-span-3 md:col-start-2 lg:col-span-3 lg:col-start-3 lg:-mt-[var(--space-lg)]", aspect: "aspect-square", speed: 0.8 },
  { cls: "md:col-span-4 md:col-start-5 lg:col-span-5 lg:col-start-7 lg:mt-[var(--space-lg)]", aspect: "aspect-[5/4]", speed: -0.3 },
  { cls: "md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-4 lg:mt-[var(--space-lg)]", aspect: "aspect-[4/3]", speed: 0.5 },
  { cls: "md:col-span-3 lg:col-span-3 lg:col-start-9", aspect: "aspect-[4/5]", speed: -0.5 },
]

function Piece({
  project,
  index,
  progress,
}: {
  project: Project
  index: number
  progress: MotionValue<number>
}) {
  const { locale } = useLanguage()
  const reduce = useReducedMotion()
  const layout = LAYOUT[index % LAYOUT.length]
  const y = useTransform(progress, [0, 1], [layout.speed * 60, layout.speed * -60])
  const title = getLocalizedText(project.title, locale)

  return (
    <m.figure className={`col-span-4 ${layout.cls}`} style={reduce ? undefined : { y }}>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
        data-cursor="Behance ↗"
      >
        <ClipReveal from="bottom" delay={0.05 * index}>
          <div className={`relative ${layout.aspect} overflow-hidden bg-paper-2`}>
            <Image
              src={project.image}
              alt={title}
              fill
              sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover grayscale-[30%] transition-[filter,transform] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          </div>
        </ClipReveal>
        <figcaption className="mt-3 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3">
          <span className="label text-ink-3">P—{pad(index + 1)}</span>
          <span className="text-[1.05rem] font-medium leading-snug tracking-[-0.015em]">
            {title}
          </span>
          <span className="label flex items-center gap-2 text-ink-2">
            {project.year}
            <SwapArrow />
          </span>
          <span />
          <span className="label col-span-2 text-ink-3">{project.type}</span>
        </figcaption>
      </a>
    </m.figure>
  )
}

export function Playground({ projects, behanceUrl }: { projects: Project[]; behanceUrl: string }) {
  const { locale } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })

  return (
    <section
      id="playground"
      ref={ref}
      aria-labelledby="playground-title"
      className="shell scroll-mt-16 py-[var(--space-xl)]"
    >
      <div className="grid-12 mb-[var(--space-lg)] items-end gap-y-6">
        <p className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-12">
          02 — {c("playground", locale)}
        </p>
        <h2 id="playground-title" className="display col-span-4 text-[length:var(--step-4)] md:col-span-5 lg:col-span-7">
          <MaskLines onView lines={[c("playground", locale)]} />
        </h2>
        <div className="col-span-4 flex flex-col gap-4 md:col-span-3 lg:col-span-4 lg:col-start-9">
          <p className="text-ink-2">{c("playgroundIntro", locale)}</p>
          <a
            href={behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-2 font-medium"
          >
            <span className="link-draw">{c("moreOnBehance", locale)}</span>
            <span className="text-signal">
              <SwapArrow />
            </span>
          </a>
        </div>
      </div>

      <div className="grid-12 gap-y-[var(--space-lg)]">
        {projects.map((p, i) => (
          <Piece key={p.id} project={p} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
