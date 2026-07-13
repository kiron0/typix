import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  return (
    <header className="border-border/70 bg-background/85 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-3 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold tracking-tight"
        >
          <span
            className="bg-primary text-primary-foreground grid size-7 place-items-center rounded-lg sm:size-8"
            aria-hidden="true"
          >
            T
          </span>
          Typix
        </Link>
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1"
        >
          <Link
            href="/"
            className="hover:bg-accent rounded-md px-2 py-2 text-xs sm:px-3 sm:text-sm"
          >
            Practice
          </Link>
          <Link
            href="/about"
            className="hover:bg-accent rounded-md px-2 py-2 text-xs sm:px-3 sm:text-sm"
          >
            About
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
