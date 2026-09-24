/** Practice areas. Every line is backed by work listed in the CV / experience data. */
export const CAPABILITIES = [
  {
    en: "Product Engineering",
    pt: "Engenharia de Produto",
    noteEn: "From idea to shipped product — scoping, architecture and delivery.",
    notePt: "Da ideia ao produto no ar — escopo, arquitetura e entrega.",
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
