import type { Locale } from "./i18n"

/** UI copy for the public site. Content (projects, experience) lives in data/portfolio.json. */
const copy = {
  role: { en: "Full-stack Software Engineer", pt: "Engenheiro de Software Full Stack" },
  heroSub: {
    en: "Interfaces, APIs, data and AI agents. From architecture to production.",
    pt: "Interfaces, APIs, dados e agentes de IA. Da arquitetura à produção.",
  },
  viewWork: { en: "View selected work", pt: "Ver trabalhos" },
  aboutResume: { en: "Career & resume", pt: "Carreira e currículo" },
  available: { en: "Open to full-stack roles", pt: "Aberto a vagas full stack" },

  selectedWork: { en: "Selected work", pt: "Trabalhos selecionados" },
  role_: { en: "Role", pt: "Papel" },
  year: { en: "Year", pt: "Ano" },
  scope: { en: "Scope", pt: "Escopo" },
  stack: { en: "Stack", pt: "Stack" },
  type: { en: "Type", pt: "Tipo" },
  viewCase: { en: "View case", pt: "Ver case" },
  offline: { en: "no longer online", pt: "fora do ar" },
  visitSite: { en: "Visit live site", pt: "Ver site no ar" },
  moreProjects: { en: "more projects in the index", pt: "projetos a mais no índice" },
  seeIndex: { en: "See the full index", pt: "Ver índice completo" },

  playground: { en: "Playground", pt: "Playground" },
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
  labPanel: { en: "The house in two dashboards", pt: "A casa em dois painéis" },
  labPanelBody: {
    en: "I run the house from Home Assistant, in two dashboards made to measure. These are their real screens, tab by tab. They are in Portuguese, captured on the night of January 1, 2027, with the clock offline and the solar inverter disconnected.",
    pt: "Controlo a casa pelo Home Assistant, em dois painéis feitos sob medida. Estas são as telas reais, aba por aba, capturadas na noite de 1º de janeiro de 2027, com o relógio fora do ar e o inversor solar desconectado.",
  },
  labPanelPick: { en: "Dashboard", pt: "Painel" },
  labPanelTabs: { en: "Tabs", pt: "Abas" },
  labPanelPan: { en: "Swipe sideways to see the whole screen.", pt: "Arraste para o lado para ver a tela toda." },
  labPanelOpen: { en: "Open full size", pt: "Abrir em tamanho real" },
  labRoutines: { en: "About thirty automations run behind it. Some of them:", pt: "Por trás rodam cerca de trinta automações. Algumas delas:" },
  labAlso: { en: "Also around the house", pt: "Também pela casa" },
  labTeaser: {
    en: "At home I automate things: a clock, a feeder for three cats, the light behind the TV.",
    pt: "Em casa, automatizo coisas: um relógio, um comedouro para três gatos, a luz atrás da TV.",
  },
  labSee: { en: "See the lab", pt: "Ver a oficina" },


  capabilities: { en: "What I do", pt: "O que eu faço" },

  career: { en: "Career", pt: "Carreira" },
  aboutLead: {
    en: "I take products from a blank canvas to production.",
    pt: "Levo produtos da tela em branco até a produção.",
  },
  aboutBody: {
    en: [
      "I have been programming since I was 12, when I ran Minecraft and Habbo servers. I studied Computer Engineering at UFGD and have worked with design since 2015.",
      "I have worked at NineTwo, TRACTIAN and OmniChat. At OmniChat I led the migration of omni.chat to Next.js and looked after the MCP and API layer that connects the AI agents to company data, alongside SEO, paid media and ABM.",
      "Today I run Sync Media and build products of my own, like Relator Digital and DrumLab, because I also play drums.",
    ],
    pt: [
      "Programo desde os 12 anos, quando mexia em servidores de Minecraft e Habbo. Estudei Engenharia de Computação na UFGD e trabalho com design desde 2015.",
      "Passei pela NineTwo, pela TRACTIAN e pela OmniChat. Na OmniChat, conduzi a migração do omni.chat para Next.js e cuidei da camada de MCP e APIs que liga os agentes de IA aos dados da empresa, junto com SEO, mídia paga e ABM.",
      "Hoje toco a Sync Media e produtos meus, como a Relator Digital e o DrumLab, porque também toco bateria.",
    ],
  },
  highlights: { en: "Results", pt: "Resultados" },
  languages: { en: "Languages", pt: "Idiomas" },
  languageList: { en: "Portuguese, native · English, C2 (EF SET)", pt: "Português, nativo · Inglês, C2 (EF SET)" },
  recognition: { en: "Recognition", pt: "Reconhecimento" },
  experience: { en: "Experience", pt: "Experiência" },
  education: { en: "Education", pt: "Formação" },
  certifications: { en: "Certifications", pt: "Certificações" },
  fullAbout: { en: "Full career & resume", pt: "Carreira completa e currículo" },
  personal: { en: "Personal", pt: "Pessoal" },
  bio: { en: "Who I am outside work", pt: "Quem eu sou fora do trabalho" },
  toCareer: { en: "Looking for my career?", pt: "Procurando minha carreira?" },
  present: { en: "Present", pt: "Atual" },

  footerLines: {
    en: ["Have something", "interesting", "to build?"],
    pt: ["Tem algo", "interessante", "pra construir?"],
  },
  resume: { en: "Resume", pt: "Currículo" },
  copyEmail: { en: "Copy", pt: "Copiar" },
  copied: { en: "Copied", pt: "Copiado" },
  elsewhere: { en: "Elsewhere", pt: "Em outros lugares" },
  backToTop: { en: "Back to top", pt: "Voltar ao topo" },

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
  beforeAfter: { en: "Before and after", pt: "Antes e depois" },
  before: { en: "Before", pt: "Antes" },
  after: { en: "After", pt: "Depois" },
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
