"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { LAB_ALSO, LAB_PROJECTS, LAB_ROUTINES, type LabImage, type LabProject } from "@/lib/lab"
import { pad } from "@/lib/projects"
import { SilentVideo } from "./silent-video"
import { ClipReveal, MaskLines, Reveal } from "@/components/motion/primitives"

function Figures({ images }: { images: LabImage[] }) {
  const { locale } = useLanguage()
  return images.map((img) => (
    <figure key={img.src} className={img.half ? "col-span-1" : img.video ? "col-span-2 max-w-lg" : "col-span-2"}>
      <ClipReveal>
        {img.video ? (
          <SilentVideo src={img.video} poster={img.src} label={img.caption[locale]} className="aspect-[4/5] w-full bg-paper-2 object-cover" />
        ) : (
          <Image
            src={img.src}
            alt={img.caption[locale]}
            width={img.width}
            height={img.height}
            sizes={img.half ? "(min-width: 1024px) 24vw, 50vw" : "(min-width: 1024px) 48vw, 100vw"}
            className="h-auto w-full bg-paper-2"
          />
        )}
      </ClipReveal>
      <figcaption className="label mt-2 text-ink-3">{img.caption[locale]}</figcaption>
    </figure>
  ))
}

function Entry({ project, index }: { project: LabProject; index: number }) {
  const { locale } = useLanguage()
  return (
    <section
      id={project.id}
      aria-labelledby={`lab-${project.id}`}
      className="grid-12 scroll-mt-16 gap-y-[var(--space-md)] border-t border-ink pb-[var(--space-xl)] pt-4"
    >
      <div className="col-span-4 md:col-span-8 lg:sticky lg:top-20 lg:col-span-5 lg:self-start">
        <p className="label flex justify-between gap-4 text-ink-3">
          <span>{pad(index + 1)}</span>
          <span className="flex items-center gap-2 text-ink-2">
            <span aria-hidden className="size-1.5 bg-signal" />
            {project.status[locale]}
          </span>
        </p>
        <h2 id={`lab-${project.id}`} className="headline mt-4 text-[length:var(--step-3)]">
          {project.title[locale]}
        </h2>
        <div className="mt-6 flex flex-col gap-4">
          {project.body[locale].map((p) => (
            <Reveal key={p}>
              <p className="max-w-[60ch] text-ink-2">{p}</p>
            </Reveal>
          ))}
        </div>
        <p className="label mt-6 text-ink-3">{project.parts.join(" · ")}</p>
      </div>

      <div className="col-span-4 grid grid-cols-2 content-start gap-x-[var(--gutter)] gap-y-[var(--space-md)] md:col-span-8 lg:col-span-6 lg:col-start-7">
        <Figures images={project.images} />
      </div>
    </section>
  )
}

function Panel() {
  const { locale } = useLanguage()
  const energy = c("labPanelEnergy", locale)
  return (
    <section id="panel" aria-labelledby="lab-panel" className="scroll-mt-16 border-t border-ink pb-[var(--space-xl)] pt-4">
      <figure>
        <ClipReveal>
          {/* The full screen is unreadable on a phone, so phones get the solar card alone. */}
          <Image src="/lab/panel-solar.webp" alt={energy} width={1414} height={1078} sizes="100vw" className="h-auto w-full bg-paper-2 md:hidden" />
          <Image src="/lab/panel-energy.webp" alt={energy} width={2400} height={1118} sizes="100vw" className="hidden h-auto w-full bg-paper-2 md:block" />
        </ClipReveal>
        <figcaption className="label mt-2 text-ink-3">{energy}</figcaption>
      </figure>

      <div className="grid-12 mt-[var(--space-lg)] gap-y-[var(--space-md)]">
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <h2 id="lab-panel" className="headline text-[length:var(--step-3)]">
            {c("labPanel", locale)}
          </h2>
          <Reveal>
            <p className="mt-6 max-w-[60ch] text-ink-2">{c("labPanelBody", locale)}</p>
          </Reveal>
          <figure className="mt-[var(--space-md)]">
            <ClipReveal>
              <Image
                src="/lab/panel-printer.webp"
                alt={c("labPanelPrinter", locale)}
                width={1048}
                height={570}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-auto w-full bg-paper-2"
              />
            </ClipReveal>
            <figcaption className="label mt-2 text-ink-3">{c("labPanelPrinter", locale)}</figcaption>
          </figure>
        </div>
        <ul className="col-span-4 border-t border-line md:col-span-8 lg:col-span-6 lg:col-start-7">
          {LAB_ROUTINES.map((r) => (
            <li key={r.en} className="border-b border-line py-4 text-[length:var(--step-1)] leading-snug tracking-[-0.01em]">
              {r[locale]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function LabView() {
  const { locale } = useLanguage()
  return (
    <div className="shell pb-[var(--space-xl)] pt-[calc(3.5rem+var(--space-lg))]">
      <p className="label mb-[var(--space-md)] text-ink-3">{c("lab", locale)}</p>
      <h1 className="display text-[length:var(--step-4)]">
        <MaskLines lines={[c("lab", locale)]} />
      </h1>
      <div className="grid-12 mb-[var(--space-xl)] mt-[var(--space-lg)] gap-y-6">
        <p className="headline col-span-4 text-[length:var(--step-2)] md:col-span-8 lg:col-span-6">{c("labLead", locale)}</p>
        <p className="col-span-4 text-ink-2 md:col-span-6 lg:col-span-5 lg:col-start-8">{c("labNote", locale)}</p>
      </div>

      <Panel />

      {LAB_PROJECTS.map((p, i) => (
        <Entry key={p.id} project={p} index={i} />
      ))}

      <section aria-labelledby="lab-also" className="grid-12 gap-y-6 border-t border-ink pt-4">
        <h2 id="lab-also" className="label col-span-4 text-ink-3 md:col-span-8 lg:col-span-3">
          {c("labAlso", locale)}
        </h2>
        <ul className="col-span-4 md:col-span-8 lg:col-span-9">
          {LAB_ALSO.map((item) => (
            <li key={item.title.en} className="grid gap-x-[var(--gutter)] gap-y-2 border-b border-line py-4 md:grid-cols-[1fr_2fr]">
              <h3 className="text-[length:var(--step-1)] font-medium tracking-[-0.02em]">{item.title[locale]}</h3>
              <div>
                <p className="text-ink-2">{item.body[locale]}</p>
                {item.images && (
                  <div className="mt-6 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-[var(--space-md)]">
                    <Figures images={item.images} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
