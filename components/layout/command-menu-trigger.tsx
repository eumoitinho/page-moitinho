"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

export type CommandProject = { id: string; title: { en: string; pt: string }; type: string }

const OPEN_EVENT = "moitinho:command-menu"

export function openCommandMenu() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

// cmdk + the palette only load the first time someone opens it.
const CommandMenu = dynamic(() => import("./command-menu").then((mod) => mod.CommandMenu), { ssr: false })

export function CommandMenuTrigger({ projects }: { projects: CommandProject[] }) {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setLoaded(true)
        setOpen((o) => !o)
      }
    }
    const onOpen = () => {
      setLoaded(true)
      setOpen(true)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_EVENT, onOpen)
    }
  }, [])

  if (!loaded) return null
  return <CommandMenu open={open} onOpenChange={setOpen} projects={projects} />
}
