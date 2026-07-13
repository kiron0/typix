import { ThemeProvider } from "@/providers/theme-provider"
import NextTopLoader from "nextjs-toploader"

import { TooltipProvider } from "@/components/ui/tooltip"

export default function Providers({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <TooltipProvider>
        <div>{children}</div>
        <NextTopLoader />
      </TooltipProvider>
    </ThemeProvider>
  )
}
