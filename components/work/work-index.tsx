"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { MaskLines } from "@/components/motion/primitives"
import { SwapArrow } from "@/components/ui-icons"
import { ArchiveIndex } from "./archive-index"
import type { Project } from "@/types/portfolio"

export function WorkIndex({ projects, selectedIds }: { projects: Project[]; selectedIds: string[] }) {
  const { locale } = useLanguage()
  return (
    <div className="shell pb-[var(--space-xl)] pt-[calc(3.5rem+var(--space-lg))]">
      <div className="grid-12 mb-[var(--space-lg)] items-end gap-y-6">
        <p className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-12">01 — {c("archiveTitle", locale)}</p>
        <h1 className="display col-span-4 text-[length:var(--step-4)] md:col-span-5 lg:col-span-7">
          <MaskLines lines={[locale === "en" ? "Work" : "Trabalhos"]} />
        </h1>
        <div className="col-span-4 flex flex-col gap-3 md:col-span-3 lg:col-span-4 lg:col-start-9">
          <p className="display text-[length:var(--step-3)]">{projects.length}</p>
          <p className="text-ink-2">{c("archiveIntro", locale)}</p>
          <p className="label flex items-center gap-2 text-ink-3">
            <span className="text-signal">●</span> {c("selectedWork", locale)}
          </p>
        </div>
      </div>

      <ArchiveIndex projects={projects} selectedIds={selectedIds} />

      <Link href="/#playground" className="group mt-[var(--space-lg)] inline-flex min-h-11 items-center gap-2 font-medium">
        <span className="link-draw">{c("playground", locale)}</span>
        <span className="text-signal">
          <SwapArrow dir="right" />
        </span>
      </Link>
    </div>
  )
}
