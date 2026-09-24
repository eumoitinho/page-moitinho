import type { Metadata } from "next"
import { WorkIndex } from "@/components/work/work-index"
import { getPortfolioData } from "@/lib/portfolio-data"
import { getArchive, getSelected } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Index of shipped work by João Moitinho — SaaS products, platforms, B2B growth pages and client websites, designed and engineered end to end.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Work — João Moitinho" },
}

export default function WorkPage() {
  const { projects } = getPortfolioData()
  const selected = getSelected(projects)
  return <WorkIndex projects={getArchive(projects)} selectedIds={selected.map((p) => p.id)} />
}
