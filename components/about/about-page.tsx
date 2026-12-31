"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { getLocalizedText } from "@/lib/localized-text"
import { RESUMES } from "@/lib/site"
import { ClipReveal, MaskLines, Reveal } from "@/components/motion/primitives"
import { Roll, SwapArrow } from "@/components/ui-icons"
import { AboutLinks, Capabilities, Highlights, Now, Numbers, Recognition, Toolkit } from "./about-parts"
import type { PortfolioData } from "@/types/portfolio"

export function AboutPage({ data }: { data: PortfolioData }) {
  const { locale } = useLanguage()
  const { personalInfo, experiences, education, certifications } = data
  const current = experiences.find((e) => e.year.endsWith("Present")) ?? experiences[0]
  const body = c("aboutBody", locale)
  const period = (s: string) => s.replace(/Present/g, c("present", locale))

  return (
    <div className="shell pb-[var(--space-xl)] pt-[calc(3.5rem+var(--space-lg))]">
      <p className="label mb-[var(--space-md)] text-ink-3">03. {c("about", locale)}</p>
      <h1 className="display text-[length:var(--step-4)]">
        <MaskLines lines={["João", "Moitinho"]} />
      </h1>

      <div className="grid-12 mt-[var(--space-lg)] gap-y-[var(--space-md)]">
        <div className="col-span-4 md:col-span-3 lg:col-span-4">
          <ClipReveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
              <Image
                src={personalInfo.photoUrl ?? "/profile-photo.jpg"}
                alt={`${personalInfo.name} ${personalInfo.lastName}`}
                fill
                priority
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 36vw, 100vw"
                className="object-cover object-[35%_center] grayscale"
              />
            </div>
          </ClipReveal>
          <p className="label mt-2 flex justify-between text-ink-3">
            <span>{c("role", locale)}</span>
            <span>{personalInfo.location}</span>
          </p>
        </div>

        <div className="col-span-4 flex flex-col gap-6 md:col-span-5 lg:col-span-6 lg:col-start-6">
          <p className="headline text-[length:var(--step-2)]">{c("aboutLead", locale)}</p>
          {body.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="text-[length:var(--step-1)] leading-[1.45] tracking-[-0.012em] text-ink-2">{p}</p>
            </Reveal>
          ))}
          <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4">
            {(["en", "pt"] as const).map((l) => (
              <a key={l} href={RESUMES[l].href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 font-medium">
                <Roll>{RESUMES[l].label}</Roll>
                <span className="text-signal">
                  <SwapArrow />
                </span>
              </a>
            ))}
          </div>
          <AboutLinks />
        </div>
      </div>

      <div className="mt-[var(--space-xl)]">
        <Numbers />
      </div>

      {current && (
        <div className="mt-[var(--space-xl)]">
          <Now experience={current} level="h2" />
        </div>
      )}

      <div className="mt-[var(--space-xl)]">
        <Highlights level="h2" />
      </div>

      <div className="mt-[var(--space-xl)]">
        <Capabilities level="h2" />
      </div>

      {/* Full experience */}
      <section aria-labelledby="experience-title" className="grid-12 mt-[var(--space-xl)] gap-y-8">
        <h2 id="experience-title" className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-3">
          {c("experience", locale)}
        </h2>
        <ol className="col-span-4 md:col-span-8 lg:col-span-9">
          {experiences.map((e) => {
            const points = getLocalizedText(e.description, locale).split("\n").filter(Boolean)
            return (
              <li key={e.id} className="border-t border-line">
                <details className="group/exp">
                  <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-4 md:grid-cols-[11rem_1fr_1fr_auto] [&::-webkit-details-marker]:hidden">
                    <span className="label col-span-2 text-ink-3 md:col-span-1">{period(e.year)}</span>
                    <span className="text-[length:var(--step-1)] font-medium tracking-[-0.02em]">{e.company}</span>
                    <span className="col-start-1 text-ink-2 md:col-start-auto">{getLocalizedText(e.role, locale)}</span>
                    <span
                      aria-hidden
                      className="label row-start-2 self-center text-ink-3 transition-transform duration-300 group-open/exp:rotate-45 md:row-start-auto"
                    >
                      +
                    </span>
                  </summary>
                  <div className="grid pb-6 md:grid-cols-[11rem_1fr] md:gap-x-4">
                    <span className="label hidden text-ink-3 md:block">{e.location}</span>
                    <div>
                      <ul className="max-w-[68ch] space-y-2 text-ink-2">
                        {points.map((pt, i) => (
                          <li key={i} className="grid grid-cols-[1rem_1fr]">
                            <span aria-hidden className="text-ink-3">–</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                      {e.tech?.length > 0 && <p className="label mt-4 text-ink-3">{e.tech.join(" · ")}</p>}
                    </div>
                  </div>
                </details>
              </li>
            )
          })}
        </ol>
      </section>

      <div className="grid-12 mt-[var(--space-xl)] gap-y-[var(--space-lg)]">
        <div className="col-span-4 md:col-span-4 lg:col-span-6">
          <Toolkit level="h2" />
        </div>
        <div className="col-span-4 md:col-span-4 lg:col-span-6">
          <Recognition level="h2" />
        </div>
        {education?.length > 0 && (
          <section aria-labelledby="edu-title" className="col-span-4 md:col-span-4 lg:col-span-5">
            <h2 id="edu-title" className="label mb-4 text-ink-3">{c("education", locale)}</h2>
            <ul>
              {education.map((ed) => (
                <li key={ed.id} className="border-t border-line py-3">
                  <p className="label text-ink-3">{ed.year}</p>
                  <p className="mt-1 font-medium tracking-[-0.015em]">{getLocalizedText(ed.course, locale)}</p>
                  <p className="text-ink-2">{ed.institution}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        {certifications?.length > 0 && (
          <section aria-labelledby="cert-title" className="col-span-4 md:col-span-4 lg:col-span-7">
            <h2 id="cert-title" className="label mb-4 text-ink-3">{c("certifications", locale)}</h2>
            <ul>
              {certifications.map((ct) => (
                <li key={ct.id} className="grid grid-cols-[1fr_auto] gap-x-4 border-t border-line py-3">
                  {ct.url ? (
                    <a href={ct.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-1.5 font-medium tracking-[-0.015em]">
                      <span className="link-draw">{ct.name}</span>
                      <SwapArrow />
                    </a>
                  ) : (
                    <span className="font-medium tracking-[-0.015em]">{ct.name}</span>
                  )}
                  <span className="label text-ink-3">{ct.year}</span>
                  <span className="text-ink-2">{ct.issuer}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
