import { Config } from "@/config";
import { getBaseURL } from "@/lib/base-url";
import { cn } from "@/lib/utils";
import Providers from "@/providers";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";

const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"] });

import "@/styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const BASE_URL = await getBaseURL();

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      template: `%s | ${Config.title} - ${Config.slogan}`,
      absolute: `${Config.title} - ${Config.slogan}`,
    },
    description: Config.description,
    openGraph: {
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
    keywords: Config.keywords,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className={cn("antialiased", jetBrainsMono.className)}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
