import type { Project } from "@/types/portfolio"

const DESIGN_CATEGORIES = new Set(["PRESS KIT", "EVENT BRANDING", "COVER ART"])

/** Graphic design / Behance work lives in the Playground, not in Selected Work. */
export function isPlayground(project: Project) {
  return DESIGN_CATEGORIES.has(project.category) || project.url.includes("behance.net")
}

const SELECTED_LIMIT = 5

/** Short list for the home page. The other featured projects stay in the index. */
export function getSelected(projects: Project[]) {
  return projects.filter((p) => p.featured && !isPlayground(p)).slice(0, SELECTED_LIMIT)
}

export function getPlayground(projects: Project[]) {
  return projects.filter(isPlayground)
}

/** Everything that is not playground, selected first. */
export function getArchive(projects: Project[]) {
  return projects.filter((p) => !isPlayground(p))
}

export function pad(n: number) {
  return String(n).padStart(2, "0")
}

export function hostname(url: string) {
  if (!url) return ""
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

export function isRemote(src: string) {
  return /^https?:\/\//.test(src)
}
