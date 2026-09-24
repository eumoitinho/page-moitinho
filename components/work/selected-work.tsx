"use client"

import { useState } from "react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { pad } from "@/lib/projects"
import { ClipReveal, MaskLines, Reveal } from "@/components/motion/primitives"
import { Roll, SwapArrow } from "@/components/ui-icons"
import { ProjectMedia } from "./project-media"
import type { Project } from "@/types/portfolio"

function yearRange(projects: Project[]) {
  const years = projects.flatMap((p) => (p.year ?? "").match(/\d{4}/g) ?? []).map(Number)
  if (!years.length) return null
  const min = Math.min(...years)
  const max = Math.max(...years)
  return min === max ? String(min) : `${min} — ${max}`
}

function ProjectBlock({ project, index, total }: { project: Project; index: number; total: number }) {
  const { locale } = useLanguage()
  const [hovered, setHovered] = useState(false)
  const title = getLocalizedText(project.title, locale).split(" | ")[0]
  const summary = project.highlight ? getLocalizedText(project.highlight, locale) : getLocalizedText(project.description, locale)
  const flip = index % 2 === 1
  const href = `/work/${project.id}`

  return (
    <article
      className="group/project grid-12 relative border-t border-line pb-[var(--space-xl)] pt-4"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* Metadata rail */}
      <div className="label col-span-4 mb-[var(--space-md)] grid grid-cols-4 gap-x-[var(--gutter)] text-ink-2 md:col-span-8 md:grid-cols-8 lg:col-span-12 lg:grid-cols-12">
        <span className="col-span-1 text-ink">
          {pad(index + 1)}
          <span className="text-ink-3"> / {pad(total)}</span>
        </span>
        <span className="col-span-2 md:col-span-3 lg:col-span-4">{project.type}</span>
        <span className="col-span-1 text-right md:col-span-1 md:text-left lg:col-span-2">{project.year ?? ""}</span>
        <span className="hidden md:col-span-3 md:block lg:col-span-5 lg:text-right">
          {project.role ? getLocalizedText(project.role, locale) : ""}
        </span>
      </div>

      {/* Title */}
      <h3
        className={`col-span-4 mb-[var(--space-md)] md:col-span-8 lg:col-span-11 ${flip ? "lg:col-start-2" : ""}`}
      >
        <Link
          href={href}
          className={`headline block outline-offset-8 ${title.length > 14 ? "text-[length:var(--step-3)]" : "text-[length:var(--step-4)]"}`}
        >
          <MaskLines
            onView
            lines={[
              <span
                key="t"
                className="inline-block transition-[font-weight] duration-500 ease-[var(--ease-out)] group-hover/project:font-[680]"
              >
                {title}
              </span>,
            ]}
          />
        </Link>
      </h3>

      {/* Media */}
      <div
        className={`col-span-4 md:col-span-8 lg:col-span-8 ${flip ? "lg:order-2 lg:col-start-5" : "lg:col-start-1"}`}
      >
        <Link href={href} tabIndex={-1} aria-hidden data-cursor={c("viewCase", locale)} className="block">
          <ClipReveal from={flip ? "right" : "left"}>
            <ProjectMedia
              id={project.id}
              src={project.image}
              gif={project.gifImage}
              alt={title}
              url={project.url}
              hovered={hovered}
              sizes="(min-width: 1024px) 64vw, 100vw"
            />
          </ClipReveal>
        </Link>
      </div>

      {/* Notes */}
      <Reveal
        className={`col-span-4 mt-6 flex flex-col gap-6 md:col-span-6 lg:col-span-3 lg:mt-0 lg:self-end ${
          flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-10"
        }`}
      >
        <p className="text-[length:var(--step-1)] leading-[1.3] tracking-[-0.015em]">{summary}</p>

        {project.areas && project.areas.length > 0 && (
          <ul className="label flex flex-wrap gap-x-3 gap-y-1 text-ink-2" aria-label={c("scope", locale)}>
            {project.areas.map((a) => (
              <li key={a} className="flex items-center gap-1.5">
                <span aria-hidden className="size-1 bg-ink-3" />
                {a}
              </li>
            ))}
          </ul>
        )}

        <p className="label text-ink-3">{project.skills.slice(0, 5).join(" · ")}</p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4">
          <Link href={href} className="group inline-flex min-h-11 items-center gap-2 font-medium">
            <Roll>{c("viewCase", locale)}</Roll>
            <span className="text-signal">
              <SwapArrow dir="right" />
            </span>
          </Link>
          {project.url && (
            <a
              href={project.url.startsWith("http") ? project.url : `https://${project.url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 text-ink-2 hover:text-ink"
            >
              <Roll>{c("visitSite", locale)}</Roll>
              <SwapArrow />
            </a>
          )}
        </div>
      </Reveal>
    </article>
  )
}

export function SelectedWork({ projects, archiveCount }: { projects: Project[]; archiveCount: number }) {
  const { locale } = useLanguage()
  const range = yearRange(projects)

  return (
    <section id="work" aria-labelledby="work-title" className="shell scroll-mt-16 pt-[var(--space-xl)]">
      <div className="grid-12 mb-[var(--space-lg)] items-end gap-y-6">
        <p className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-12">01 — {c("selectedWork", locale)}</p>
        <h2 id="work-title" className="display col-span-4 text-[length:var(--step-4)] md:col-span-6 lg:col-span-7">
          <MaskLines onView lines={[c("selectedWork", locale)]} />
        </h2>
        <div className="col-span-4 flex flex-col gap-4 md:col-span-2 lg:col-span-4 lg:col-start-9">
          <p className="label flex justify-between text-ink-2">
            <span>{pad(projects.length)} {c("projects", locale)}</span>
            {range && <span>{range}</span>}
          </p>
          <p className="text-ink-2">{c("selectedIntro", locale)}</p>
        </div>
      </div>

      <div>
        {projects.map((p, i) => (
          <ProjectBlock key={p.id} project={p} index={i} total={projects.length} />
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
