"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c, type CopyKey } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { hostname, pad } from "@/lib/projects"
import { ClipReveal, MaskLines, Reveal } from "@/components/motion/primitives"
import { SwapArrow } from "@/components/ui-icons"
import { ProjectMedia } from "@/components/work/project-media"
import { ArchitectureDiagram } from "./architecture-diagram"
import { BeforeAfter } from "./before-after"
import type { LocalizedText, Project } from "@/types/portfolio"

type Section = { key: CopyKey; text?: LocalizedText; kind?: "architecture" | "outcome" }

function sectionsFor(project: Project): Section[] {
  const cs = project.caseStudy
  if (!cs) return [{ key: "overview", text: project.description }]
  const list: Section[] = [
    { key: "context", text: cs.context },
    { key: "problem", text: cs.problem },
    { key: "owned", text: cs.owned },
    { key: "engineering", text: cs.engineering },
  ]
  if (cs.architecture?.length) list.push({ key: "architecture", kind: "architecture" })
  if (cs.outcome) list.push({ key: "outcome", text: cs.outcome, kind: "outcome" })
  return list.filter((s) => s.kind === "architecture" || s.text)
}

export function CaseStudyView({
  project,
  position,
  total,
  next,
}: {
  project: Project
  position: number
  total: number
  next: Project
}) {
  const { locale } = useLanguage()
  const title = getLocalizedText(project.title, locale).split(" | ")[0]
  const lead = project.highlight ? getLocalizedText(project.highlight, locale) : null
  const sections = sectionsFor(project)
  const liveUrl = project.url ? (project.url.startsWith("http") ? project.url : `https://${project.url}`) : ""
  const nextTitle = getLocalizedText(next.title, locale).split(" | ")[0]

  const meta: { label: string; value: React.ReactNode }[] = [
    project.role && { label: c("role_", locale), value: getLocalizedText(project.role, locale) },
    project.year && { label: c("year", locale), value: project.year },
    { label: c("type", locale), value: project.type },
    project.areas?.length && { label: c("scope", locale), value: project.areas.join(" / ") },
  ].filter(Boolean) as { label: string; value: React.ReactNode }[]

  return (
    <article>
      {/* Intro */}
      <header className="shell pb-[var(--space-lg)] pt-[calc(3.5rem+var(--space-lg))]">
        <nav aria-label="Breadcrumb" className="label mb-[var(--space-md)] flex items-center gap-2 text-ink-3">
          <Link href="/work" className="-my-3 py-3 hover:text-ink">
            {c("allWork", locale)}
          </Link>
          <span aria-hidden>/</span>
          <span className="text-ink-2">
            {pad(position)} / {pad(total)}
          </span>
        </nav>

        <h1 className={`headline ${title.length > 16 ? "text-[length:var(--step-3)]" : "text-[length:var(--step-4)]"}`}>
          <MaskLines lines={[title]} />
        </h1>

        <div className="grid-12 mt-[var(--space-lg)] gap-y-8">
          <div className="col-span-4 flex flex-col gap-5 md:col-span-5 lg:col-span-6">
            {lead && <p className="lead">{lead}</p>}
          </div>
          <dl className="col-span-4 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-5 md:col-span-3 md:grid-cols-1 lg:col-span-5 lg:col-start-8 lg:grid-cols-2">
            {meta.map((item) => (
              <div key={item.label} className="border-t border-line pt-2">
                <dt className="label text-ink-3">{item.label}</dt>
                <dd className="mt-1">{item.value}</dd>
              </div>
            ))}
            {liveUrl && (
              <div className="border-t border-line pt-2">
                <dt className="label text-ink-3">URL</dt>
                <dd className="mt-1">
                  {project.offline ? (
                    <span className="text-ink-2">
                      {hostname(liveUrl)} <span className="text-ink-3">({c("offline", locale)})</span>
                    </span>
                  ) : (
                    <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="group -my-2 inline-flex items-center gap-1.5 py-2">
                      <span className="link-draw">{hostname(liveUrl)}</span>
                      <span className="text-signal">
                        <SwapArrow />
                      </span>
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      {/* Hero visual — morphs from the thumbnail on the index */}
      <div className="shell">
        <ProjectMedia
          id={project.id}
          src={project.image}
          alt={title}
          url={project.url}
          sizes="100vw"
          priority
          aspect="aspect-[16/9]"
        />
      </div>

      {/* Narrative */}
      <div className="shell py-[var(--space-xl)]">
        {sections.map((s) => (
          <section key={s.key} aria-labelledby={`sec-${s.key}`} className="grid-12 gap-y-4 border-t border-line pb-[var(--space-lg)] pt-4">
            <h2 id={`sec-${s.key}`} className="label col-span-4 text-ink-3 md:col-span-2 lg:col-span-3">
              {c(s.key, locale)}
            </h2>
            <div className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-5">
              {s.kind === "architecture" && project.caseStudy?.architecture ? (
                <Reveal>
                  <ArchitectureDiagram tiers={project.caseStudy.architecture} caption={c("architecture", locale)} />
                </Reveal>
              ) : s.kind === "outcome" && s.text ? (
                <p className="headline text-[length:var(--step-3)]">
                  <span className="text-signal">→ </span>
                  {getLocalizedText(s.text, locale)}
                </p>
              ) : s.text ? (
                <Reveal>
                  <p className="text-[length:var(--step-1)] leading-[1.4] tracking-[-0.012em]">{getLocalizedText(s.text, locale)}</p>
                </Reveal>
              ) : null}
            </div>
          </section>
        ))}

        <section aria-labelledby="sec-stack" className="grid-12 gap-y-4 border-t border-line pt-4">
          <h2 id="sec-stack" className="label col-span-4 text-ink-3 md:col-span-2 lg:col-span-3">
            {c("stack", locale)}
          </h2>
          <ul className="col-span-4 flex flex-wrap gap-x-5 gap-y-2 md:col-span-6 lg:col-span-8 lg:col-start-5">
            {project.skills.map((s) => (
              <li key={s} className="text-[length:var(--step-1)] tracking-[-0.015em] text-ink-2">
                {s}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {project.comparison && <BeforeAfter comparison={project.comparison} title={title} />}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section aria-label={c("screens", locale)} className="shell pb-[var(--space-xl)]">
          <p className="label mb-4 text-ink-3">{c("screens", locale)}</p>
          <div className="grid-12 gap-y-[var(--gutter)]">
            {project.gallery.map((src, i) => (
              <div
                key={src}
                className={
                  i === 0
                    ? "col-span-4 md:col-span-8 lg:col-span-12"
                    : i % 2 === 1
                      ? "col-span-4 md:col-span-4 lg:col-span-7"
                      : "col-span-4 md:col-span-4 lg:col-span-5 lg:mt-[var(--space-lg)]"
                }
              >
                <ClipReveal>
                  <div className="frame relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={src}
                      alt={`${title}, ${c("screens", locale).toLowerCase()} ${i + 1}`}
                      fill
                      sizes={i === 0 ? "100vw" : "(min-width: 1024px) 58vw, 100vw"}
                      className="object-cover object-top"
                    />
                  </div>
                </ClipReveal>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Next project */}
      <Link
        href={`/work/${next.id}`}
        data-cursor={c("viewCase", locale)}
        className="group block border-t border-ink"
      >
        <div className="shell grid-12 items-end gap-y-6 py-[var(--space-lg)]">
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <p className="label mb-4 flex items-center gap-2 text-ink-3">
              {c("nextProject", locale)} <SwapArrow dir="right" />
            </p>
            <p className="headline text-[length:var(--step-3)] transition-[font-weight] duration-500 group-hover:font-[680]">
              {nextTitle}
            </p>
            <p className="label mt-3 text-ink-2">{next.type}</p>
          </div>
          <div className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9">
            <div className="frame relative aspect-[16/10] overflow-hidden">
              <Image
                src={next.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
