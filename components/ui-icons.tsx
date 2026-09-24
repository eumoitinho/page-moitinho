/** Tiny inline arrows used by the text links. Stroke follows currentColor. */

export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M2.5 8h10M9 4.5L12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowDown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M8 2.5v10M4.5 9L8 12.5 11.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  )
}

/** Arrow that slides out and back in on group hover (see .arrow-swap). */
export function SwapArrow({ dir = "up-right" }: { dir?: "up-right" | "right" }) {
  const Icon = dir === "right" ? ArrowRight : ArrowUpRight
  return (
    <span className="arrow-swap" data-dir={dir} aria-hidden>
      <Icon />
      <Icon />
    </span>
  )
}

/** Text that rolls up to a copy of itself on group hover (see .roll). */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  )
}
