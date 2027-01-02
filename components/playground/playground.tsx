"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { ClipReveal, MaskLines } from "@/components/motion/primitives"
import { SwapArrow } from "@/components/ui-icons"
import type { Project } from "@/types/portfolio"

/* Freeform placement on the 12-col grid. Deliberately off-grid vertically. */
const LAYOUT = [
  { cls: "md:col-span-5 lg:col-span-5 lg:col-start-1", aspect: "md:aspect-[5/4]" },
  { cls: "md:col-span-3 lg:col-span-4 lg:col-start-8 md:mt-[var(--space-xl)]", aspect: "md:aspect-[4/5]" },
  { cls: "md:col-span-3 md:col-start-2 lg:col-span-3 lg:col-start-3 lg:-mt-[var(--space-lg)]", aspect: "md:aspect-square" },
  { cls: "md:col-span-4 md:col-start-5 lg:col-span-5 lg:col-start-7 lg:mt-[var(--space-lg)]", aspect: "md:aspect-[5/4]" },
  { cls: "md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-4 lg:mt-[var(--space-lg)]", aspect: "md:aspect-[4/3]" },
  { cls: "md:col-span-3 lg:col-span-3 lg:col-start-9", aspect: "md:aspect-[4/5]" },
]

function Piece({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const { locale } = useLanguage()
  const layout = LAYOUT[index % LAYOUT.length]
  const title = getLocalizedText(project.title, locale)

  return (
    <figure className={`${index === 0 ? "col-span-4" : "col-span-2"} ${layout.cls}`}>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
        data-cursor="Behance ↗"
      >
        <ClipReveal from="bottom" delay={index % 2 ? 0.08 : 0}>
          <div className={`relative ${index === 0 ? "aspect-[5/4]" : "aspect-square"} ${layout.aspect} overflow-hidden bg-paper-2`}>
            <Image
              src={project.image}
              alt={title}
              fill
              sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover grayscale-[30%] transition-[filter,transform] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          </div>
        </ClipReveal>
        <figcaption className="mt-3 grid gap-y-1 md:grid-cols-[1fr_auto] items-baseline gap-x-3">
          <span className="font-medium md:text-[1.05rem] leading-snug tracking-[-0.015em]">
            {title}
          </span>
          <span className="label flex items-center gap-2 text-ink-2">
            {project.year}
            <SwapArrow />
          </span>
        </figcaption>
      </a>
    </figure>
  )
}

export function Playground({ projects, behanceUrl }: { projects: Project[]; behanceUrl: string }) {
  const { locale } = useLanguage()

  return (
    <section
      id="playground"
      aria-labelledby="playground-title"
      className="shell scroll-mt-16 py-[var(--space-xl)]"
    >
      <div className="grid-12 mb-[var(--space-lg)] items-end gap-y-6">
        <h2 id="playground-title" className="display col-span-4 text-[length:var(--step-4)] md:col-span-5 lg:col-span-7">
          <MaskLines onView lines={[c("playground", locale)]} />
        </h2>
        <div className="col-span-4 flex flex-col gap-4 md:col-span-3 md:items-end lg:col-span-4 lg:col-start-9">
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
          <Piece key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
