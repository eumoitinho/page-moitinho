import type { Metadata } from "next"
import { AboutPage } from "@/components/about/about-page"
import { getPortfolioData } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Career",
  description:
    "João Moitinho, full-stack software engineer working across web products, backend, data, AI agents and interface design. Experience, capabilities and education.",
  alternates: { canonical: "/about" },
  openGraph: { title: "Career | João Moitinho" },
}

export default function Page() {
  return <AboutPage data={getPortfolioData()} />
}
