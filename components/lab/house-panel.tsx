"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { HOUSE_PANELS } from "@/lib/lab-panel"

const chip = "label shrink-0 border px-3 py-2 transition-colors"
const on = "border-ink bg-ink text-paper"
const off = "border-line text-ink-2 hover:border-ink hover:text-ink"

/** The real dashboards, one full screen at a time. The sidebar inside each screenshot works too. */
export function HousePanelViewer() {
  const { locale } = useLanguage()
  const [panelId, setPanelId] = useState(HOUSE_PANELS[0].id)
  const [tabId, setTabId] = useState(HOUSE_PANELS[0].tabs[0].id)
  const top = useRef<HTMLDivElement>(null)

  const panel = HOUSE_PANELS.find((p) => p.id === panelId) ?? HOUSE_PANELS[0]
  const tab = panel.tabs.find((t) => t.id === tabId) ?? panel.tabs[0]
  const { shot, phone } = tab
  const isSheet = shot.width < 600
  const alt = `${panel.name}: ${tab.label[locale]}`

  function open(nextPanel: string, nextTab: string) {
    setPanelId(nextPanel)
    setTabId(nextTab)
    // Screens are tall: start the next one from its top.
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: "start" })
  }

  return (
    <div ref={top} className="scroll-mt-14">
      <div className="sticky top-14 z-10 flex flex-col gap-2 bg-paper py-3">
        <div role="group" aria-label={c("labPanelPick", locale)} className="flex gap-2">
          {HOUSE_PANELS.map((p) => (
            <button key={p.id} type="button" aria-pressed={p.id === panel.id} onClick={() => open(p.id, p.tabs[0].id)} className={`${chip} ${p.id === panel.id ? on : off}`}>
              {p.name}
            </button>
          ))}
        </div>
        <div role="group" aria-label={c("labPanelTabs", locale)} className="-mx-[var(--margin)] flex gap-2 overflow-x-auto px-[var(--margin)] [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">
          {panel.tabs.map((t) => (
            <button key={t.id} type="button" aria-pressed={t.id === tab.id} onClick={() => open(panel.id, t.id)} className={`${chip} ${t.id === tab.id ? on : off}`}>
              {t.label[locale]}
            </button>
          ))}
        </div>
      </div>

      <figure>
        <div className="bg-[#0b0c0f]">
          {phone && (
            <div className="relative md:hidden">
              <Image key={phone.src} unoptimized src={phone.src} alt={alt} width={phone.width} height={phone.height} className="h-auto w-full" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 flex" style={{ height: `${((113 / phone.height) * 100).toFixed(2)}%` }}>
                {panel.tabs.map((t) => (
                  <button key={t.id} type="button" tabIndex={-1} onClick={() => open(panel.id, t.id)} className="flex-1" />
                ))}
              </div>
            </div>
          )}
          {!phone && !isSheet && <p className="label bg-paper pb-2 text-ink-3 md:hidden">{c("labPanelPan", locale)}</p>}
          <div className={`overflow-x-auto ${phone ? "hidden md:block" : ""}`}>
            <div className={`relative mx-auto ${isSheet ? "max-w-[494px]" : "min-w-[820px]"}`}>
              <Image key={shot.src} unoptimized src={shot.src} alt={alt} width={shot.width} height={shot.height} className="h-auto w-full" />
              {!isSheet && (
                <div aria-hidden className="absolute inset-x-0 top-0 [container-type:inline-size]">
                  {panel.tabs.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      tabIndex={-1}
                      onClick={() => open(panel.id, t.id)}
                      className="absolute left-0 cursor-pointer"
                      style={{ top: `${t.navY - panel.nav.item / 2}cqw`, height: `${panel.nav.item}cqw`, width: `${panel.nav.width}cqw` }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <figcaption className="label mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-ink-3">
          <span>{alt}</span>
          <a href={shot.src} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-ink">
            {c("labPanelOpen", locale)}
          </a>
        </figcaption>
      </figure>
    </div>
  )
}
