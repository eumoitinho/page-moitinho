"use client"

import { useState } from "react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { ClipReveal, MaskLines, Reveal } from "@/components/motion/primitives"
import { SwapArrow } from "@/components/ui-icons"
import { ProjectMedia } from "./project-media"
import type { Project } from "@/types/portfolio"

/**
 * One card, one link: the picture first, then the name and a line about it.
 * The first project opens the section full width; the others sit in pairs,
 * the right column a step lower, like the playground grid.
 */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { locale } = useLanguage()
  const [hovered, setHovered] = useState(false)
  const title = getLocalizedText(project.title, locale).split(" | ")[0]
  const summary = project.highlight ? getLocalizedText(project.highlight, locale) : getLocalizedText(project.description, locale)
  const lead = index === 0
  const right = !lead && index % 2 === 0

  return (
    <article
      data-cursor={c("viewCase", locale)}
      className={`group relative col-span-4 ${lead ? "md:col-span-8 lg:col-span-12" : "lg:col-span-6"} ${right ? "md:mt-[var(--space-lg)]" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <ClipReveal delay={right ? 0.1 : 0}>
        <ProjectMedia
          id={project.id}
          src={project.image}
          gif={project.gifImage}
          alt=""
          chrome={false}
          aspect={lead ? "aspect-[16/9] md:aspect-[2/1]" : "aspect-[16/9]"}
          hovered={hovered}
          sizes={lead ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
        />
      </ClipReveal>

      <Reveal delay={right ? 0.2 : 0.1} className={`mt-5 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2.5 ${lead ? "md:grid-cols-[1fr_1fr_auto] md:items-baseline" : ""}`}>
        <h3 className={`headline ${lead ? "text-[length:var(--step-3)]" : "text-[length:var(--step-2)]"}`}>
          {/* the link covers the whole card */}
          <Link href={`/work/${project.id}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className={`col-span-2 row-start-2 max-w-[46ch] text-ink-2 ${lead ? "md:col-span-1 md:row-start-auto md:text-[length:var(--step-1)] md:leading-[1.35]" : ""}`}>{summary}</p>
        <span aria-hidden className={`col-start-2 row-start-1 self-center text-[length:var(--step-1)] text-signal ${lead ? "md:col-start-auto md:row-start-auto" : ""}`}>
          <SwapArrow dir="right" />
        </span>
      </Reveal>
    </article>
  )
}

export function SelectedWork({ projects, archiveCount }: { projects: Project[]; archiveCount: number }) {
  const { locale } = useLanguage()

  return (
    <section id="work" aria-labelledby="work-title" className="shell scroll-mt-16 pt-[var(--space-xl)]">
      <div className="grid-12 mb-[var(--space-lg)] items-end gap-y-6">
        <h2 id="work-title" className="display col-span-4 text-[length:var(--step-4)] md:col-span-8 lg:col-span-12">
          <MaskLines onView lines={[c("selectedWork", locale)]} />
        </h2>
      </div>

      <div className="grid-12 mb-[var(--space-xl)] gap-y-[var(--space-lg)]">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>

      <Link
        href="/work"
        className="group grid-12 items-baseline border-y border-line py-[var(--space-md)] transition-colors hover:bg-ink hover:text-paper"
      >
        <span className="display col-span-1 text-[length:var(--step-3)] md:col-span-2">+{archiveCount}</span>
        <span className="col-span-3 text-[length:var(--step-1)] tracking-[-0.015em] md:col-span-4 lg:col-span-6">
          {c("moreProjects", locale)}
        </span>
        <span className="label col-span-4 mt-3 flex items-center gap-2 md:col-span-2 md:mt-0 md:justify-end lg:col-span-4">
          {c("seeIndex", locale)} <SwapArrow dir="right" />
        </span>
      </Link>
    </section>
  )
}
