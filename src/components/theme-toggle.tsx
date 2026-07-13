"use client"

import { LaptopIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme = "system", setTheme } = useTheme()
  const nextTheme =
    theme === "system" ? "light" : theme === "light" ? "dark" : "system"
  const label = "Theme: " + theme + ". Switch to " + nextTheme

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          className={className}
          size="icon"
          variant="ghost"
          aria-label={label}
          onClick={() => setTheme(nextTheme)}
        >
          {theme === "dark" ? (
            <MoonIcon />
          ) : theme === "light" ? (
            <SunIcon />
          ) : (
            <LaptopIcon />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  )
}
