import type { Metadata } from "next"
import { JetBrains_Mono } from "next/font/google"
import { Config } from "@/config"
import Providers from "@/providers"
import { getBaseURL } from "@/utils"

import { cn } from "@/lib/utils"

import "@/styles/globals.css"

const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export async function generateMetadata(): Promise<Metadata> {
  const BASE_URL = await getBaseURL()
  const metadataBase = new URL(BASE_URL)
  const title = `${Config.title} - ${Config.slogan}`

  return {
    metadataBase,
    applicationName: Config.title,
    title: {
      template: `%s | ${Config.title} - ${Config.slogan}`,
      absolute: title,
    },
    description: Config.description,
    keywords: Config.keywords,
    authors: [{ name: Config.author.name, url: Config.author.portfolio }],
    creator: Config.author.name,
    publisher: Config.author.name,
    category: "Utilities",
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      title,
      description: Config.description,
      url: metadataBase,
      siteName: Config.title,
      images: [
        {
          url: new URL("/root.jpg", BASE_URL),
          width: 800,
          height: 600,
          alt: Config.title,
        },
        {
          url: new URL("/root.jpg", BASE_URL),
          width: 1200,
          height: 900,
          alt: Config.title,
        },
        {
          url: new URL("/root.jpg", BASE_URL),
          width: 1920,
          height: 1440,
          alt: Config.title,
        },
        {
          url: new URL("/root.jpg", BASE_URL),
          width: 4000,
          height: 3000,
          alt: Config.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: Config.description,
      creator: Config.author.name,
      images: [new URL("/root.jpg", BASE_URL).toString()],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body
        className={cn("antialiased", jetBrainsMono.className)}
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
