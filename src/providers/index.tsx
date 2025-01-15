import { ThemeToggle } from "@/components/theme-toggle";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/providers/theme-provider";
import NextTopLoader from "nextjs-toploader";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <main>
        {children}
        <ThemeToggle className="fixed right-4 top-4" />
      </main>
      <Toaster />
      <NextTopLoader />
    </ThemeProvider>
  );
}
