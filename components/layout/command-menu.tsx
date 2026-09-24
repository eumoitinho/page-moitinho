"use client"

import { useRouter } from "next/navigation"
import { Command } from "cmdk"
import * as Dialog from "@radix-ui/react-dialog"
import { useTheme } from "next-themes"
import { useLanguage } from "@/contexts/language-context"
import { c } from "@/lib/copy"
import { CONTACT, NAV, RESUMES } from "@/lib/site"
import { SOCIALS } from "./socials"
import type { CommandProject } from "./command-menu-trigger"

const itemClass =
  "group flex min-h-11 cursor-pointer items-center justify-between gap-4 px-4 text-[0.95rem] tracking-[-0.01em] text-ink-2 data-[selected=true]:bg-ink data-[selected=true]:text-paper"

export function CommandMenu({
  open,
  onOpenChange,
  projects,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  projects: CommandProject[]
}) {
  const router = useRouter()
  const { locale, setLocale } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()

  const run = (fn: () => void) => {
    onOpenChange(false)
    fn()
  }
  const go = (href: string) => run(() => router.push(href))
  const external = (href: string) => run(() => window.open(href, "_blank", "noopener,noreferrer"))

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Command menu"
      loop
      overlayClassName="fixed inset-0 z-[70] bg-paper/70 backdrop-blur-[2px]"
      contentClassName="fixed left-1/2 top-[12vh] z-[71] w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 border border-ink bg-paper text-ink shadow-[8px_8px_0_0_var(--ink)]"
    >
      <Dialog.Title className="sr-only">Command menu</Dialog.Title>
      <Dialog.Description className="sr-only">{c("search", locale)}</Dialog.Description>
      <div className="flex items-center justify-between border-b border-line px-4 pt-3">
        <span className="label text-ink-3">moitinho.dev</span>
        <kbd className="label text-ink-3">esc</kbd>
      </div>
      <Command.Input
        placeholder={c("search", locale)}
        className="w-full border-b border-line bg-transparent px-4 py-4 text-[1.35rem] tracking-[-0.02em] outline-none placeholder:text-ink-3"
      />
      <Command.List className="max-h-[min(60vh,440px)] overflow-y-auto overscroll-contain py-2">
        <Command.Empty className="label px-4 py-6 text-ink-3">{c("noResults", locale)}</Command.Empty>

        <Command.Group heading={c("navigate", locale)} className="[&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.06em] [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-ink-3">
          {[{ id: "home", href: "/", en: "Home", pt: "Início" }, ...NAV, { id: "bio", href: "/bio", en: "Bio", pt: "Bio" }].map((item) => (
            <Command.Item key={item.id} value={`go ${item.en} ${item.pt}`} onSelect={() => go(item.href)} className={itemClass}>
              <span>
                {c("goTo", locale)} {item[locale]}
              </span>
              <span className="label opacity-60">{item.href}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading={c("projects", locale)} className="[&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.06em] [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-ink-3">
          {projects.map((p) => (
            <Command.Item key={p.id} value={`project ${p.title.en} ${p.type}`} onSelect={() => go(`/work/${p.id}`)} className={itemClass}>
              <span className="truncate">{p.title[locale]}</span>
              <span className="label shrink-0 opacity-60">{p.type}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading={c("actions", locale)} className="[&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.06em] [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-ink-3">
          <Command.Item value="email mail contact" onSelect={() => run(() => (window.location.href = `mailto:${CONTACT.email}`))} className={itemClass}>
            <span>{c("emailMe", locale)}</span>
            <span className="label opacity-60">{CONTACT.email}</span>
          </Command.Item>
          <Command.Item value="resume cv english pdf" onSelect={() => external(RESUMES.en.href)} className={itemClass}>
            <span>{RESUMES.en.label}</span>
            <span className="label opacity-60">PDF ↗</span>
          </Command.Item>
          <Command.Item value="curriculo curriculum portugues pdf" onSelect={() => external(RESUMES.pt.href)} className={itemClass}>
            <span>{RESUMES.pt.label}</span>
            <span className="label opacity-60">PDF ↗</span>
          </Command.Item>
          <Command.Item value="theme dark light tema" onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))} className={itemClass}>
            <span>{c("toggleTheme", locale)}</span>
            <span className="label opacity-60">{resolvedTheme === "dark" ? "Light" : "Dark"}</span>
          </Command.Item>
          <Command.Item value="language idioma portugues english" onSelect={() => run(() => setLocale(locale === "en" ? "pt" : "en"))} className={itemClass}>
            <span>{c("switchLanguage", locale)}</span>
            <span className="label opacity-60">{locale === "en" ? "PT" : "EN"}</span>
          </Command.Item>
          {SOCIALS.map((s) => (
            <Command.Item key={s.name} value={`social ${s.name}`} onSelect={() => external(s.url)} className={itemClass}>
              <span>{s.name}</span>
              <span className="label opacity-60">↗</span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  )
}
