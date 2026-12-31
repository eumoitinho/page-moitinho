import type React from "react"
import type { Metadata, Viewport } from "next"
import { Instrument_Sans, Geist_Mono } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/language-context"
import { ThemeProvider } from "@/components/theme-provider"
import { MotionProvider } from "@/components/motion/motion-provider"
import { getPortfolioData } from "@/lib/portfolio-data"
import { SITE_URL } from "@/lib/site"

const instrument = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-instrument",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
  weight: ["400", "500"],
})

const TITLE = "João Moitinho | Full-stack Software Engineer"
const DESCRIPTION =
  "Full-stack software engineer with 8+ years of experience. TypeScript, Next.js, Node.js, PostgreSQL, multi-tenant SaaS and AI agents, from architecture to production."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | João Moitinho",
  },
  description: DESCRIPTION,
  applicationName: "João Moitinho",
  authors: [{ name: "João Moitinho", url: SITE_URL }],
  creator: "João Moitinho",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "pt_BR",
    url: SITE_URL,
    siteName: "João Moitinho",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2efe9" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e0c" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { personalInfo, socials } = getPortfolioData()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "João Moitinho",
    alternateName: `${personalInfo.name} ${personalInfo.lastName}`,
    url: SITE_URL,
    image: `${SITE_URL}${personalInfo.photoUrl ?? "/profile-photo.jpg"}`,
    jobTitle: "Full-stack Software Engineer",
    worksFor: { "@type": "Organization", name: personalInfo.currentCompany },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Presidente Venceslau",
      addressRegion: "São Paulo",
      addressCountry: "BR",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal da Grande Dourados" },
    sameAs: socials.map((s) => s.url),
    knowsAbout: [
      "Product engineering",
      "Interface design",
      "Design systems",
      "Next.js",
      "TypeScript",
      "AI / LLM products",
      "Growth engineering",
      "Graphic design",
    ],
  }

  return (
    <html
      lang="en"
      className={`${instrument.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <MotionProvider>{children}</MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
