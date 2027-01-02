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
  // the work side, then the person: two different pages, so two names that cannot be swapped
  { id: "about", href: "/about", en: "Career", pt: "Carreira" },
  { id: "lab", href: "/lab", en: "Lab", pt: "Oficina" },
  { id: "bio", href: "/bio", en: "Personal", pt: "Pessoal" },
  { id: "contact", href: "/contact", en: "Contact", pt: "Contato" },
] as const
