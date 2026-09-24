import type React from "react"
import { ViewTransition } from "react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { CursorLabel } from "@/components/layout/cursor-label"
import { CommandMenuTrigger } from "@/components/layout/command-menu-trigger"
import { SkipLink } from "@/components/layout/skip-link"
import { getPortfolioData } from "@/lib/portfolio-data"
import { getArchive } from "@/lib/projects"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { projects } = getPortfolioData()
  const commandProjects = getArchive(projects).map((p) => ({ id: p.id, title: p.title, type: p.type }))

  return (
    <>
      <SkipLink />
      <span id="top" />
      <SiteHeader />
      <ViewTransition>
        <main id="content" tabIndex={-1} className="outline-none">
          {children}
        </main>
      </ViewTransition>
      <SiteFooter />
      <CommandMenuTrigger projects={commandProjects} />
      <CursorLabel />
    </>
  )
}
