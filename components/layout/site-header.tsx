"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { NAV } from "@/lib/site"
import { c } from "@/lib/copy"
import { Roll } from "@/components/ui-icons"
import { LanguageSwitch, ThemeSwitch } from "./prefs"
import { MobileMenu } from "./mobile-menu"
import { Signature } from "./signature"

function isActive(pathname: string, href: string) {
  if (href.startsWith("/#")) return false
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const { locale } = useLanguage()
  const pathname = usePathname()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)

  // Hide while scrolling down, reveal on scroll up. One passive listener, rAF-throttled.
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 8)
        setPastHero(y > window.innerHeight * 0.75)
        setHidden(y > 160 && y > lastY.current + 4 ? true : y < lastY.current - 4 ? false : (h) => h)
        lastY.current = y
        ticking = false
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out)] ${
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "border-b border-line bg-paper/92 backdrop-blur-[6px]" : "border-b border-transparent"}`}
      >
        <div className="shell grid-12 h-14 items-center">
          <Link
            href="/"
            className="col-span-3 flex h-14 items-center transition-colors hover:text-signal md:col-span-6 lg:col-span-3"
          >
            {pathname === "/" && !pastHero ? (
              // the home page already opens with the full signature
              <span aria-label="João Moitinho" role="img" className="text-[1.35rem] font-bold leading-none tracking-[-0.05em]">
                JM.
              </span>
            ) : (
              <Signature key={String(pastHero)} className="h-11 w-auto animate-in fade-in duration-500" />
            )}
          </Link>

          <nav aria-label="Primary" className="hidden lg:col-span-6 lg:block">
            <ul className="flex items-center gap-[clamp(1rem,2.4vw,2.5rem)]">
              {NAV.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group flex py-2"
                    >
                      <span className={`text-[0.95rem] font-medium tracking-[-0.02em] ${active ? "text-signal" : ""}`}>
                        <Roll>{item[locale]}</Roll>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="col-span-1 flex items-center justify-end gap-5 md:col-span-2 lg:col-span-3">
            <LanguageSwitch className="hidden lg:flex" />
            <ThemeSwitch className="hidden lg:flex" />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="group label flex min-h-11 items-center gap-2 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span aria-hidden className="flex flex-col gap-[3px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current transition-[width] duration-300 group-hover:w-2.5" />
              </span>
              {c("menu", locale)}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
