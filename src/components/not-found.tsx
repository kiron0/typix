import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"

export default function NotFound() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="grid min-h-[calc(100dvh-4rem)] place-items-center px-4 text-center">
        <div>
          <p className="text-muted-foreground font-mono text-sm">404</p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Page not found
          </h1>
          <p className="text-muted-foreground mt-3">
            This page moved or never existed.
          </p>
          <Link href="/" className={buttonVariants({ className: "mt-6" })}>
            <ArrowLeftIcon /> Back to practice
          </Link>
        </div>
      </main>
    </div>
  )
}
