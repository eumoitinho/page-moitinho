/** Practice areas. Every line is backed by work listed in the CV / experience data. */
export const CAPABILITIES = [
  {
    en: "Product Engineering",
    pt: "Engenharia de Produto",
    noteEn: "From idea to shipped product: scoping, architecture and delivery.",
    notePt: "Da ideia ao produto no ar: escopo, arquitetura e entrega.",
    tools: "Next.js · TypeScript · Bun",
  },
  {
    en: "Interface Design",
    pt: "Design de Interface",
    noteEn: "Flows and UI designed in Figma and finished in code.",
    notePt: "Fluxos e UI desenhados no Figma e finalizados em código.",
    tools: "Figma",
  },
  {
    en: "Design Systems",
    pt: "Design Systems",
    noteEn: "Coded systems with tokens and linting that keep every page on brand.",
    notePt: "Sistemas codificados com tokens e lint que mantêm cada página na marca.",
    tools: "Tailwind · CSS tokens",
  },
  {
    en: "Frontend Systems",
    pt: "Sistemas de Frontend",
    noteEn: "App Router architecture, i18n, SEO and performance.",
    notePt: "Arquitetura App Router, i18n, SEO e performance.",
    tools: "React · Next.js",
  },
  {
    en: "Backend & APIs",
    pt: "Backend & APIs",
    noteEn: "Typed APIs, data modeling, auth, payments and multi-tenancy.",
    notePt: "APIs tipadas, modelagem de dados, auth, pagamentos e multi-tenancy.",
    tools: "Node · Elysia · PostgreSQL · Drizzle",
  },
  {
    en: "AI & LLM Products",
    pt: "Produtos com IA & LLM",
    noteEn: "Agents connected to real data via MCP, LLM features in production.",
    notePt: "Agentes conectados a dados reais via MCP, features com LLM em produção.",
    tools: "Claude · Azure OpenAI · MCP · n8n",
  },
  {
    en: "Growth & Analytics",
    pt: "Growth & Analytics",
    noteEn: "Experiments, attribution and full-funnel instrumentation.",
    notePt: "Experimentos, atribuição e instrumentação de funil completo.",
    tools: "PostHog · GA4 · GTM · HubSpot",
  },
  {
    en: "Brand & Motion",
    pt: "Marca & Motion",
    noteEn: "Identities, press kits, cover art and motion graphics.",
    notePt: "Identidades, press kits, capas e motion graphics.",
    tools: "Adobe CC · After Effects",
  },
] as const

export const TOOLKIT = [
  "Next.js / React / TypeScript",
  "Node · Bun · Elysia / PostgreSQL · Drizzle",
  "Sanity · Payload · Strapi",
  "Claude · Azure OpenAI · MCP",
  "PostHog · GA4 · GTM · HubSpot",
  "Figma · Adobe Creative Cloud",
] as const

/** Numbers confirmed in the CV and LinkedIn profile. */
export const NUMBERS = [
  { value: 50, suffix: "+", key: "numProjects" },
  { value: 6, suffix: "+", key: "numEngineering" },
  { value: 10, suffix: "+", key: "numDesign" },
] as const

/** Results with a named source. Nothing here is estimated. */
export const HIGHLIGHTS = [
  {
    value: "+15%",
    en: "conversion rate on inbound leads from TRACTIAN's industry pages after the revamp of every PT page.",
    pt: "na taxa de conversão de leads inbound das páginas de indústria da TRACTIAN após o revamp de todas as páginas em PT.",
    source: "TRACTIAN · 2026",
  },
  {
    value: "2×",
    en: "incoming leads on the same budget for most of NineTwo's client portfolio after moving it to Next.js.",
    pt: "no volume de leads com o mesmo orçamento na maior parte da carteira da NineTwo após a migração para Next.js.",
    source: "NineTwo · 2025",
  },
  {
    value: "$20K→$138K",
    en: "ARR at NineTwo within a year of the new stack and martech structure, which I helped build.",
    pt: "de ARR na NineTwo em um ano com o novo stack e a nova estrutura de martech, que ajudei a construir.",
    source: "NineTwo · 2025–2026",
  },
  {
    value: "5 pages",
    en: "adopted the demo-capture variant from my latest A/B test at OmniChat as the permanent solution.",
    pt: "adotaram como solução permanente a variante de captura de demo do meu último teste A/B na OmniChat.",
    source: "OmniChat · 2026",
  },
  {
    value: "29+",
    en: "production projects shipped at NineTwo for clients in the US, Europe and LATAM.",
    pt: "projetos em produção entregues na NineTwo para clientes nos EUA, Europa e LATAM.",
    source: "NineTwo · 2025–2026",
  },
  {
    value: "1.2M",
    en: "Spotify streams on \"Universe\" by Berg, whose single cover I designed.",
    pt: "de streams no Spotify em \"Universe\", do Berg, cuja capa eu desenhei.",
    source: "Cover art · 2023",
  },
] as const

export const RECOGNITION = [
  { en: "Patent registered with INPI, Brazil's National Institute of Industrial Property", pt: "Patente registrada no INPI (Instituto Nacional da Propriedade Industrial)", year: "2024" },
  { en: "Research published at TISE 2023: UFFA, a progressive web app for financial education", pt: "Pesquisa publicada na TISE 2023: UFFA, um progressive web app para educação financeira", year: "2023" },
  { en: "Design and EPK credits for Spinnin Records, Groovy Society and Silver Panda", pt: "Créditos de design e EPK para Spinnin Records, Groovy Society e Silver Panda", year: "2018–2026" },
] as const
