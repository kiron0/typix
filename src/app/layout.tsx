import { Config } from "@/config";
import { cn } from "@/lib/utils";
import Layout from "@/providers";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";

const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"] });

import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: `%s | ${Config.title} - ${Config.slogan}`,
    absolute: `${Config.title} - ${Config.slogan}`,
  },
  description: Config.description,
  keywords: Config.keywords,
};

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
        <Layout>{children} </Layout>
      </body>
    </html>
  );
}
