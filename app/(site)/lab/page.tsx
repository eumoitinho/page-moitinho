import type { Metadata } from "next"
import { LabView } from "@/components/lab/lab-view"

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Home automation as a hobby, by João Moitinho: ESP32 firmware, electronics and 3D-printed parts running, or being tested, at home.",
  alternates: { canonical: "/lab" },
  openGraph: { title: "Lab | João Moitinho" },
}

export default function LabPage() {
  return <LabView />
}
