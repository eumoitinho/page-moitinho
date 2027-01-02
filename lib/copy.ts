import type { Locale } from "./i18n"

/** UI copy for the public site. Content (projects, experience) lives in data/portfolio.json. */
const copy = {
  role: { en: "Full-stack Software Engineer", pt: "Engenheiro de Software Full Stack" },
  roleAlt: { en: "Product & applied AI", pt: "Produto & IA aplicada" },
  heroLines: {
    en: ["I design", "& ship", "digital", "products."],
    pt: ["Desenho", "& lanço", "produtos", "digitais."],
  },
  heroSub: {
    en: "Interfaces, APIs, data and AI agents. From architecture to production.",
    pt: "Interfaces, APIs, dados e agentes de IA. Da arquitetura à produção.",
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
  available: { en: "Open to full-stack roles", pt: "Aberto a vagas full stack" },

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

  lab: { en: "Lab", pt: "Oficina" },
  labLead: {
    en: "Home automation is my hobby. The house is where software has to move motors, survive bad Wi-Fi and get along with cats.",
    pt: "Automação residencial é o meu hobby. Em casa, o software precisa mover motor, aguentar Wi-Fi ruim e conviver com gatos.",
  },
  labNote: {
    en: "I build these with an ESP32, a soldering iron and a 3D printer. Claude helps me with firmware and 3D models; measuring, soldering, assembling and testing happen on my bench. Some pieces run every day, others are still prototypes, and each one says which.",
    pt: "Faço tudo com ESP32, ferro de solda e impressora 3D. O Claude me ajuda no firmware e nos modelos 3D; medir, soldar, montar e testar acontece na minha bancada. Algumas peças rodam todo dia, outras ainda são protótipo, e cada uma diz em que pé está.",
  },
  labAlso: { en: "Also around the house", pt: "Também pela casa" },
  labTeaser: {
    en: "Away from work, I automate the house: a self-cleaning litter box, a clock that reacts to voice, a feeder for three cats.",
    pt: "Fora do trabalho, automatizo a casa: uma caixa de areia que se limpa, um relógio que reage à voz, um comedouro para três gatos.",
  },
  labSee: { en: "See the lab", pt: "Ver a oficina" },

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
      "I have been programming since I was 12, when I started with Minecraft and Habbo servers, and later studied Computer Engineering at UFGD. Design came along the way: since 2015 I have made identities, press kits and cover art for artists like Welker, Berg and Silver Panda. That eye for composition still shapes every interface I build.",
      "Along the way I led marketing at a junior enterprise, worked in clinical engineering on MRI and CT equipment, and ran the whole digital presence of a travel company. Each of those taught me to read a product from the business side.",
      "Then came engineering at scale. At NineTwo I moved a 25+ client portfolio from WordPress to Next.js and took on the full rebuild of Pesados Web, a national truck marketplace. At TRACTIAN I looked after the main web properties. At OmniChat I led the migration of omni.chat to Next.js end to end and owned the MCP and API layer that connects the company's AI agents to its data, alongside SEO, paid media and ABM.",
      "I also build products of my own, like Relator Digital, a multi-tenant analytics SaaS with an AI analyst, and DrumLab, because I also play drums. 50+ projects shipped for clients in Brazil, the US and Europe.",
    ],
    pt: [
      "Programo desde os 12 anos, quando comecei com servidores de Minecraft e Habbo, e depois estudei Engenharia de Computação na UFGD. O design veio no caminho: desde 2015 faço identidades, press kits e capas para artistas como Welker, Berg e Silver Panda. Esse olhar para composição ainda guia cada interface que construo.",
      "No caminho liderei o marketing de uma empresa júnior, trabalhei com engenharia clínica em equipamentos de ressonância e tomografia e cuidei de toda a presença digital de uma agência de turismo. Cada uma dessas experiências me ensinou a ler um produto pelo lado do negócio.",
      "Depois veio a engenharia em escala. Na NineTwo, migrei uma carteira de mais de 25 clientes de WordPress para Next.js e assumi a reconstrução completa do Pesados Web, um marketplace nacional de caminhões. Na TRACTIAN cuidei das principais propriedades web da empresa. Na OmniChat conduzi de ponta a ponta a migração do omni.chat para Next.js e fiquei responsável pela camada de MCP e APIs que liga os agentes de IA aos dados da empresa, junto com SEO, mídia paga e ABM.",
      "Também construo meus próprios produtos, como a Relator Digital, um SaaS multi-tenant de analytics com um analista de IA, e o DrumLab, porque também toco bateria. Mais de 50 projetos entregues para clientes no Brasil, nos EUA e na Europa.",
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
