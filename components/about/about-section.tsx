"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { ClipReveal, MaskLines, Reveal } from "@/components/motion/primitives"
import { AboutLinks, Capabilities, Highlights, Now, Numbers, Timeline, Toolkit } from "./about-parts"
import type { Experience, PersonalInfo } from "@/types/portfolio"

export function AboutSection({ personalInfo, experiences }: { personalInfo: PersonalInfo; experiences: Experience[] }) {
  const current = experiences.find((e) => e.year.endsWith("Present")) ?? experiences[0]
  const { locale } = useLanguage()
  const body = c("aboutBody", locale)

  return (
    <section id="about" aria-labelledby="about-title" className="shell scroll-mt-16 pb-[var(--space-xl)] pt-[var(--space-lg)]">
      <p className="label mb-[var(--space-md)] text-ink-3">03. {c("about", locale)}</p>

      <div className="grid-12 gap-y-[var(--space-md)]">
        <h2 id="about-title" className="headline col-span-4 text-[length:var(--step-3)] md:col-span-8 lg:col-span-10">
          <MaskLines onView lines={[c("aboutLead", locale)]} />
        </h2>

        <div className="col-span-3 md:col-span-3 lg:col-span-3 lg:col-start-1">
          <ClipReveal from="bottom">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
              <Image
                src={personalInfo.photoUrl ?? "/profile-photo.jpg"}
                alt={`${personalInfo.name} ${personalInfo.lastName}`}
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 36vw, 75vw"
                className="object-cover object-[35%_center] grayscale"
              />
            </div>
          </ClipReveal>
          <p className="label mt-2 text-ink-3">{personalInfo.location}</p>
        </div>

        <div className="col-span-4 flex flex-col gap-5 md:col-span-5 lg:col-span-5 lg:col-start-6">
          {body.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className={i === 0 ? "lead" : "text-ink-2"}>{p}</p>
            </Reveal>
          ))}
          <AboutLinks />
        </div>
      </div>

      <div className="mt-[var(--space-xl)]">
        <Numbers />
      </div>

      {current && (
        <div className="mt-[var(--space-xl)]">
          <Now experience={current} />
        </div>
      )}

      <div className="mt-[var(--space-xl)]">
        <Highlights limit={4} />
      </div>

      <div className="mt-[var(--space-xl)]">
        <Capabilities />
      </div>

      <div className="grid-12 mt-[var(--space-xl)] gap-y-[var(--space-lg)]">
        <div className="col-span-4 md:col-span-3 lg:col-span-4">
          <Toolkit />
        </div>
        <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-6">
          <Timeline experiences={experiences} limit={6} />
        </div>
      </div>
    </section>
  )
}
