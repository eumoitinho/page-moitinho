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
    en: "Product, interfaces, AI and interactive experiences. From the first sketch to production.",
    pt: "Produto, interfaces, IA e experiências interativas. Do primeiro rabisco à produção.",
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
    en: "Products I conceived, designed and engineered: SaaS, platforms, AI and B2B growth surfaces that are live.",
    pt: "Produtos que concebi, desenhei e desenvolvi: SaaS, plataformas, IA e superfícies de growth B2B que estão no ar.",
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
    en: "Every shipped project: products, platforms, websites and landing pages.",
    pt: "Todos os projetos no ar: produtos, plataformas, sites e landing pages.",
  },
  moreProjects: { en: "more projects in the index", pt: "projetos a mais no índice" },
  seeIndex: { en: "See the full index", pt: "Ver índice completo" },

  playground: { en: "Playground", pt: "Playground" },
  playgroundIntro: {
    en: "Graphic design, press kits, cover art and brand systems. The visual side of the practice, outside product work.",
    pt: "Design gráfico, press kits, capas e sistemas de marca. O lado visual da prática, fora do trabalho de produto.",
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
    en: "Design and engineering are one practice here. I take products from a blank canvas to production. Then I measure whether they work.",
    pt: "Aqui, design e engenharia são uma prática só. Levo produtos da tela em branco até a produção. Depois meço se funcionam.",
  },
  aboutBody: {
    en: [
      "I studied Computer Engineering at UFGD, but I started in graphic design. Since 2015 I have made identities, press kits and cover art for artists like Welker, Berg and Silver Panda. That eye for composition still shapes every interface I build.",
      "Along the way I led marketing at a junior enterprise, worked in clinical engineering on MRI and CT equipment, and ran the whole digital presence of a travel company. Each of those taught me to read a product from the business side.",
      "Then came engineering at scale. As tech lead at NineTwo I moved a 25+ client portfolio from WordPress to Next.js and helped the company grow from US$20K to US$138K ARR. At TRACTIAN I owned the growth team's public web. Today, at OmniChat, I own website conversion and build AI agents connected to the marketing stack through MCP.",
      "On the side I build products of my own, like Relator Digital, an analytics SaaS with an AI analyst, and DrumLab, because I also play drums. 50+ projects shipped for clients in Brazil, the US and Europe.",
    ],
    pt: [
      "Estudei Engenharia de Computação na UFGD, mas comecei no design gráfico. Desde 2015 faço identidades, press kits e capas para artistas como Welker, Berg e Silver Panda. Esse olhar para composição ainda guia cada interface que construo.",
      "No caminho liderei o marketing de uma empresa júnior, trabalhei com engenharia clínica em equipamentos de ressonância e tomografia e cuidei de toda a presença digital de uma agência de turismo. Cada uma dessas experiências me ensinou a ler um produto pelo lado do negócio.",
      "Depois veio a engenharia em escala. Como tech lead na NineTwo, migrei uma carteira de mais de 25 clientes de WordPress para Next.js e ajudei a empresa a crescer de US$ 20 mil para US$ 138 mil de ARR. Na TRACTIAN fui responsável pela web pública do time de growth. Hoje, na OmniChat, cuido da conversão do site e construo agentes de IA conectados ao stack de marketing via MCP.",
      "Em paralelo construo meus próprios produtos, como o Relator Digital, um SaaS de analytics com um analista de IA, e o DrumLab, porque também toco bateria. Mais de 50 projetos entregues para clientes no Brasil, nos EUA e na Europa.",
    ],
  },
  now: { en: "Now", pt: "Agora" },
  highlights: { en: "Results", pt: "Resultados" },
  languages: { en: "Languages", pt: "Idiomas" },
  languageList: { en: "Portuguese, native · English, C2 (EF SET)", pt: "Português, nativo · Inglês, C2 (EF SET)" },
  recognition: { en: "Recognition", pt: "Reconhecimento" },
  experience: { en: "Experience", pt: "Experiência" },
  education: { en: "Education", pt: "Formação" },
  certifications: { en: "Certifications", pt: "Certificações" },
  fullAbout: { en: "Full profile", pt: "Perfil completo" },
  bio: { en: "Bio: the person behind the work", pt: "Bio: a pessoa por trás do trabalho" },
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
