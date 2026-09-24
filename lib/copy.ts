import type { Locale } from "./i18n"

/** UI copy for the public site. Content (projects, experience) lives in data/portfolio.json. */
const copy = {
  role: { en: "Design Engineer", pt: "Design Engineer" },
  roleAlt: { en: "Creative Full-stack Developer", pt: "Creative Full-stack Developer" },
  heroLines: {
    en: ["I design", "& ship", "digital", "products."],
    pt: ["Desenho", "& lanço", "produtos", "digitais."],
  },
  heroSub: {
    en: "Product, interfaces, AI and interactive experiences — from the first sketch to production.",
    pt: "Produto, interfaces, IA e experiências interativas — do primeiro rabisco à produção.",
  },
  heroHint: {
    en: "Move over the type to inspect it",
    pt: "Passe o cursor sobre o texto para inspecionar",
  },
  heroHintTouch: { en: "Drag the frame to inspect the type", pt: "Arraste o frame para inspecionar o texto" },
  viewWork: { en: "View selected work", pt: "Ver trabalhos" },
  aboutResume: { en: "About & resume", pt: "Sobre & currículo" },
  currently: { en: "Currently", pt: "Atualmente" },
  at: { en: "at", pt: "na" },
  based: { en: "Based in", pt: "Em" },
  available: { en: "Open to selected projects", pt: "Aberto a projetos selecionados" },

  selectedWork: { en: "Selected work", pt: "Trabalhos selecionados" },
  selectedIntro: {
    en: "Products I conceived, designed and engineered — SaaS, platforms and B2B growth surfaces that are live.",
    pt: "Produtos que concebi, desenhei e desenvolvi — SaaS, plataformas e superfícies de growth B2B que estão no ar.",
  },
  role_: { en: "Role", pt: "Papel" },
  year: { en: "Year", pt: "Ano" },
  scope: { en: "Scope", pt: "Escopo" },
  stack: { en: "Stack", pt: "Stack" },
  type: { en: "Type", pt: "Tipo" },
  viewCase: { en: "View case", pt: "Ver case" },
  visitSite: { en: "Visit live site", pt: "Ver site no ar" },
  archiveTitle: { en: "Index", pt: "Índice" },
  archiveIntro: {
    en: "Every shipped client project — websites, platforms and landing pages.",
    pt: "Todos os projetos de clientes no ar — sites, plataformas e landing pages.",
  },
  moreProjects: { en: "more projects in the index", pt: "projetos a mais no índice" },
  seeIndex: { en: "See the full index", pt: "Ver índice completo" },

  playground: { en: "Playground", pt: "Playground" },
  playgroundIntro: {
    en: "Graphic design, press kits, cover art and brand systems — the visual side of the practice, outside product work.",
    pt: "Design gráfico, press kits, capas e sistemas de marca — o lado visual da prática, fora do trabalho de produto.",
  },
  moreOnBehance: { en: "More on Behance", pt: "Mais no Behance" },

  numbers: { en: "In numbers", pt: "Em números" },
  numProjects: { en: "Projects shipped", pt: "Projetos entregues" },
  numEngineering: { en: "Years building software", pt: "Anos construindo software" },
  numDesign: { en: "Years designing", pt: "Anos de design" },

  capabilities: { en: "What I do", pt: "O que eu faço" },
  toolkit: { en: "Current toolkit", pt: "Ferramentas atuais" },

  about: { en: "About", pt: "Sobre" },
  aboutLead: {
    en: "Design and engineering are one practice here. I take products from a blank canvas to production — and then measure whether they work.",
    pt: "Aqui, design e engenharia são uma prática só. Levo produtos da tela em branco até a produção — e depois meço se funcionam.",
  },
  aboutBody: {
    en: [
      "I studied Computer Engineering, but started in graphic design — over a decade of brand identities, press kits and cover art for artists and companies. That eye for composition is still how I approach every interface.",
      "Today I build full products end to end: interface design, frontend systems, APIs and databases, and the analytics layer that tells us what to ship next. Lately that includes AI in production — agents connected to real data through MCP, and LLM features inside the products I ship.",
      "50+ projects for clients in Brazil, the US and Europe, from B2B SaaS and marketplaces to telemedicine and growth engineering at scale.",
    ],
    pt: [
      "Estudei Engenharia de Computação, mas comecei no design gráfico — mais de uma década de identidades visuais, press kits e capas para artistas e empresas. Esse olhar para composição ainda guia cada interface que faço.",
      "Hoje construo produtos completos de ponta a ponta: design de interface, sistemas de frontend, APIs e bancos de dados, e a camada de analytics que diz o que entregar em seguida. Isso inclui IA em produção — agentes conectados a dados reais via MCP e funcionalidades com LLM dentro dos produtos que entrego.",
      "Mais de 50 projetos para clientes no Brasil, EUA e Europa, de SaaS B2B e marketplaces a telemedicina e growth engineering em escala.",
    ],
  },
  experience: { en: "Experience", pt: "Experiência" },
  education: { en: "Education", pt: "Formação" },
  certifications: { en: "Certifications", pt: "Certificações" },
  fullAbout: { en: "Full profile", pt: "Perfil completo" },
  bio: { en: "Bio — the person behind the work", pt: "Bio — a pessoa por trás do trabalho" },
  present: { en: "Present", pt: "Atual" },

  footerLines: {
    en: ["Have something", "interesting", "to build?"],
    pt: ["Tem algo", "interessante", "pra construir?"],
  },
  letsTalk: { en: "Let's talk.", pt: "Vamos conversar." },
  copyEmail: { en: "Copy", pt: "Copiar" },
  copied: { en: "Copied", pt: "Copiado" },
  localTime: { en: "Local time", pt: "Horário local" },
  elsewhere: { en: "Elsewhere", pt: "Em outros lugares" },
  backToTop: { en: "Back to top", pt: "Voltar ao topo" },
  rights: { en: "Designed & built by me.", pt: "Desenhado & construído por mim." },

  menu: { en: "Menu", pt: "Menu" },
  close: { en: "Close", pt: "Fechar" },
  search: { en: "Type a command or search…", pt: "Digite um comando ou busque…" },
  noResults: { en: "No results.", pt: "Nenhum resultado." },
  navigate: { en: "Navigate", pt: "Navegar" },
  projects: { en: "Projects", pt: "Projetos" },
  actions: { en: "Actions", pt: "Ações" },
  goTo: { en: "Go to", pt: "Ir para" },
  emailMe: { en: "Email me", pt: "Enviar e-mail" },
  toggleTheme: { en: "Toggle theme", pt: "Alternar tema" },
  switchLanguage: { en: "Português", pt: "English" },
  skip: { en: "Skip to content", pt: "Pular para o conteúdo" },

  context: { en: "Context", pt: "Contexto" },
  problem: { en: "Problem", pt: "Problema" },
  owned: { en: "What I owned", pt: "O que eu assumi" },
  engineering: { en: "Engineering", pt: "Engenharia" },
  architecture: { en: "Architecture", pt: "Arquitetura" },
  outcome: { en: "Outcome", pt: "Resultado" },
  overview: { en: "Overview", pt: "Visão geral" },
  screens: { en: "Screens", pt: "Telas" },
  nextProject: { en: "Next project", pt: "Próximo projeto" },
  allWork: { en: "All work", pt: "Todos os trabalhos" },
  notFound: { en: "Page not found", pt: "Página não encontrada" },
  notFoundBody: {
    en: "This page doesn't exist or has moved.",
    pt: "Esta página não existe ou foi movida.",
  },
  backHome: { en: "Back to home", pt: "Voltar ao início" },
} as const

export type CopyKey = keyof typeof copy

export function c<K extends CopyKey>(key: K, locale: Locale): (typeof copy)[K]["en"] {
  return copy[key][locale] as (typeof copy)[K]["en"]
}
