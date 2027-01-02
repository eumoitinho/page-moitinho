import { Hero } from "@/components/hero/hero"
import { SelectedWork } from "@/components/work/selected-work"
import { Playground } from "@/components/playground/playground"
import { LabTeaser } from "@/components/lab/lab-teaser"
import { AboutSection } from "@/components/about/about-section"
import { getPortfolioData } from "@/lib/portfolio-data"
import { getArchive, getPlayground, getSelected } from "@/lib/projects"

export default function Home() {
  const { personalInfo, projects, experiences, socials } = getPortfolioData()
  const selected = getSelected(projects)
  const archiveCount = getArchive(projects).length - selected.length
  const behance = socials.find((s) => s.name === "Behance")?.url ?? "https://www.behance.net/joaomoitinh1"

  return (
    <>
      <Hero personalInfo={personalInfo} />
      <SelectedWork projects={selected} archiveCount={archiveCount} />
      <Playground projects={getPlayground(projects)} behanceUrl={behance} />
      <LabTeaser />
      <AboutSection personalInfo={personalInfo} experiences={experiences} />
    </>
  )
}
