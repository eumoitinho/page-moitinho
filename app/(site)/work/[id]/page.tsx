import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudyView } from "@/components/case/case-study"
import { getPortfolioData } from "@/lib/portfolio-data"
import { getArchive, getPlayground, isPlayground } from "@/lib/projects"

type Props = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return getPortfolioData().projects.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = getPortfolioData().projects.find((p) => p.id === id)
  if (!project) return { title: "Project not found" }

  const title = project.title.en.split(" | ")[0]
  const description = project.highlight?.en ?? project.description.en
  return {
    title,
    description,
    alternates: { canonical: `/work/${project.id}` },
    openGraph: { title: `${title} | João Moitinho`, description, type: "article" },
    twitter: { title: `${title} | João Moitinho`, description },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  const { projects } = getPortfolioData()
  const project = projects.find((p) => p.id === id)
  if (!project) notFound()

  // Navigate within the list the project belongs to.
  const list = isPlayground(project) ? getPlayground(projects) : getArchive(projects)
  const index = list.findIndex((p) => p.id === project.id)
  const next = list[(index + 1) % list.length]

  return <CaseStudyView project={project} position={index + 1} total={list.length} next={next} />
}
