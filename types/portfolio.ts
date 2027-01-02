export interface LocalizedText {
  en: string
  pt: string
}

export interface PersonalInfo {
  name: string
  lastName: string
  title: LocalizedText
  description: LocalizedText
  email: string
  location: string
  availableForWork: boolean
  currentRole: LocalizedText
  currentCompany: string
  currentPeriod: string
  photoUrl?: string
}

export interface Social {
  name: string
  handle: string
  url: string
}

export interface Experience {
  id: string
  year: string
  role: LocalizedText
  company: string
  location: string
  description: LocalizedText
  tech: string[]
}

export interface Project {
  id: string
  title: LocalizedText
  image: string
  url: string
  category: string
  type: string
  featured: boolean
  description: LocalizedText
  skills: string[]
  highlight?: LocalizedText
  /** The site I built is no longer reachable, so its URL is shown without a link. */
  offline?: boolean
  /** Year or range shown in project metadata. Only set when sourced. */
  year?: string
  /** What I did on the project, e.g. "Sole engineer" or "Design". */
  role?: LocalizedText
  /** Short list of disciplines, e.g. ["Product", "Frontend", "Backend"]. */
  areas?: string[]
  /** Extra screenshots shown in the case study. */
  gallery?: string[]
  /** Previous version of a rebuilt site next to the new one. */
  comparison?: Comparison
  caseStudy?: CaseStudy
}

export interface Comparison {
  before: { image: string; label: LocalizedText }
  after: { image: string; label: LocalizedText }
  changes: { aspect: LocalizedText; before: LocalizedText; after: LocalizedText }[]
}

export interface CaseStudy {
  context?: LocalizedText
  problem?: LocalizedText
  owned?: LocalizedText
  engineering?: LocalizedText
  outcome?: LocalizedText
  /** Architecture diagram, top to bottom. Each tier holds one or more nodes. */
  architecture?: { label: string; detail?: string }[][]
}

export interface Article {
  id: string
  title: LocalizedText
  slug: LocalizedText
  excerpt: LocalizedText
  content: LocalizedText
  coverImage: string
  category: string
  tags: string[]
  publishedAt: string
  updatedAt: string
  published: boolean
  readTime: number
}

export interface Education {
  id: string
  year: string
  institution: string
  course: LocalizedText
}

export interface Certification {
  id: string
  name: string
  issuer: string
  year: string
  url?: string
}

export interface PortfolioData {
  personalInfo: PersonalInfo
  skills: string[]
  socials: Social[]
  experiences: Experience[]
  education: Education[]
  certifications: Certification[]
  projects: Project[]
  articles: Article[]
}

