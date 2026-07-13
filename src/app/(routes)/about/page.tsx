import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon, GaugeIcon, KeyboardIcon, LockIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Footer } from "@/components/home/footer"
import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "About",
  description: "How Typix measures typing speed and accuracy.",
}

export default function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-20">
        <p className="text-muted-foreground text-sm font-medium">About Typix</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
          Focused typing practice, without noise.
        </h1>
        <p className="text-muted-foreground mt-4 max-w-2xl leading-7">
          Typix is a fast, private typing test for building consistent speed and
          accuracy. Pick a mode, type the shown text, and review clear results.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Info icon={<GaugeIcon />} heading="Metrics">
            Raw WPM counts typed characters. Net WPM removes errors. Accuracy is
            correct characters divided by typed characters.
          </Info>
          <Info icon={<KeyboardIcon />} heading="Controls">
            Typing starts the timer. Backspace corrects. Escape pauses. Use
            restart anytime.
          </Info>
          <Info icon={<LockIcon />} heading="Privacy">
            Settings and recent results stay in your browser. Nothing is
            uploaded.
          </Info>
        </div>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-semibold">Practice tips</h2>
          <ul className="text-muted-foreground list-disc space-y-2 pl-5 leading-7">
            <li>Prioritize accuracy, then increase speed.</li>
            <li>Keep shoulders relaxed and use every finger.</li>
            <li>
              Practice short sessions regularly instead of one long session.
            </li>
            <li>Use difficult words or custom text to target weak spots.</li>
          </ul>
        </section>

        <Link href="/" className={buttonVariants({ className: "mt-10" })}>
          <ArrowLeftIcon /> Back to practice
        </Link>
      </main>
      <Footer />
    </div>
  )
}

function Info({
  icon,
  heading,
  children,
}: {
  icon: React.ReactNode
  heading: string
  children: React.ReactNode
}) {
  return (
    <article className="bg-card rounded-2xl border p-5 shadow-sm">
      <div className="bg-primary text-primary-foreground mb-4 grid size-9 place-items-center rounded-lg">
        {icon}
      </div>
      <h2 className="font-semibold">{heading}</h2>
      <p className="text-muted-foreground mt-2 text-sm leading-6">{children}</p>
    </article>
  )
}
