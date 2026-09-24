import type { Metadata } from "next"
import { BioView } from "@/components/bio/bio-view"

export const metadata: Metadata = {
  title: "Bio",
  description: "The person behind the work — a personal page by João Moitinho, away from screens.",
  alternates: { canonical: "/bio" },
  openGraph: { title: "Bio — João Moitinho" },
}

export default function BioPage() {
  return <BioView />
}
