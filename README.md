# moitinho.dev

Portfolio of João Moitinho — design engineer / creative full-stack developer.

## Stack

Next.js 16 (App Router, static generation) · React 19 · Tailwind CSS 4 · framer-motion (LazyMotion) · cmdk · next-themes.

## Structure

```
app/
  (site)/            public pages — share header, footer, ⌘K menu, cursor label
    page.tsx         home: hero, selected work, playground, about
    work/            index + case studies (/work/[id], statically generated)
    about/ contact/ bio/ articles/
  admin/             content editor (writes data/portfolio.json)
components/
  hero/              signature "type specimen" frame interaction
  work/ case/        selected work, archive index, case study, architecture diagram
  playground/ about/ contact/ bio/
  layout/            header, mobile menu, footer, command menu, cursor label
  motion/            reveal primitives, motion provider
data/portfolio.json  all content (projects, experience, case-study fields)
lib/                 copy (EN/PT UI strings), site constants, project helpers
public/              screenshots, CV PDFs and LaTeX sources
```

## Content

Projects live in `data/portfolio.json`. Optional fields drive the case studies:
`year`, `role`, `areas`, `gallery`, and `caseStudy` (`context`, `problem`, `owned`,
`engineering`, `outcome`, `architecture` tiers). Featured projects that are not
graphic-design work appear in *Selected work*; Behance / design pieces go to *Playground*.

## Scripts

```
npm run dev
npm run build
npm run typecheck
```
