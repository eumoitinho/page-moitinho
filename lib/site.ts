export const SITE_URL = "https://moitinho.dev"

export const CONTACT = {
  email: "joao@moitinho.dev",
  phoneLabel: "+55 41 99503-4442",
  whatsapp: "https://wa.me/5541995034442",
  timeZone: "America/Sao_Paulo",
  city: "Presidente Venceslau, BR",
} as const

export const RESUMES = {
  en: { href: "/resume.pdf", label: "Resume (EN)" },
  pt: { href: "/curriculum.pdf", label: "Currículo (PT)" },
} as const

export const NAV = [
  { id: "work", href: "/work", en: "Work", pt: "Trabalhos" },
  { id: "playground", href: "/#playground", en: "Playground", pt: "Playground" },
  { id: "about", href: "/about", en: "About", pt: "Sobre" },
  { id: "bio", href: "/bio", en: "Bio", pt: "Bio" },
  { id: "lab", href: "/lab", en: "Lab", pt: "Oficina" },
  { id: "contact", href: "/contact", en: "Contact", pt: "Contato" },
] as const
