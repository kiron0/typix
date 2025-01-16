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
        <div className="fixed bottom-0 right-0 p-4">
          <ThemeToggle />
        </div>
      </main>
      <Toaster />
      <NextTopLoader />
    </ThemeProvider>
  );
}
