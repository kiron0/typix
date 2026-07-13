import { Config } from "@/config"

export function Footer() {
  return (
    <footer className="text-muted-foreground mx-auto w-full max-w-5xl px-4 py-8 text-center text-xs sm:px-6">
      Built by{" "}
      <a
        href={Config.author.portfolio}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-foreground underline underline-offset-4"
      >
        {Config.author.name}
      </a>
      . Results stay on your device.
    </footer>
  )
}
