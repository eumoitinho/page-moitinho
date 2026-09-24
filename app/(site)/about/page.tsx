import type { Metadata } from "next"
import { AboutPage } from "@/components/about/about-page"
import { getPortfolioData } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "About",
  description:
    "João Moitinho — design engineer working across product, interface design, full-stack engineering, AI and growth. Experience, capabilities and education.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About — João Moitinho" },
}

export default function Page() {
  return <AboutPage data={getPortfolioData()} />
}
