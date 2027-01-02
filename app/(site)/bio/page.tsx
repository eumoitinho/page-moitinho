import type { Metadata } from "next"
import { BioView } from "@/components/bio/bio-view"

export const metadata: Metadata = {
  title: "Personal",
  description: "The person behind the work, a personal page by João Moitinho, away from screens.",
  alternates: { canonical: "/bio" },
  openGraph: { title: "Personal | João Moitinho" },
}

export default function BioPage() {
  return <BioView />
}
