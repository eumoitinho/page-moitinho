import type { Metadata } from "next"
import { ContactView } from "@/components/contact/contact-view"
import { getPortfolioData } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with João Moitinho by email, WhatsApp, LinkedIn, GitHub and Behance.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | João Moitinho" },
}

export default function ContactPage() {
  return <ContactView socials={getPortfolioData().socials} />
}
