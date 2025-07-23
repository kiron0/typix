"use client"

import * as React from "react"
import { calculateAccuracyPercentage } from "@/utils"

import { cn } from "@/lib/utils"
import { useIsMobile } from "@/hooks/use-mobile"
import { useEngine } from "@/hooks/useEngine"
import { CountDownTimer } from "@/components/home/count-down-timer"
import { GeneratedWords } from "@/components/home/generated-words"
import { RestartButton } from "@/components/home/restart-button"
import { Results } from "@/components/home/results"
import { UserTypings } from "@/components/home/user-typings"
import { Loading } from "@/components/loading"
import { ThemeToggle } from "@/components/theme-toggle"

import { Footer } from "./footer"
import { Mobile } from "./mobile"
import { Settings } from "./settings"

export function Home() {
  const isMobile = useIsMobile()

  const { words, typed, timeLeft, errors, state, restart, totalTyped, wpm } =
    useEngine()

  const [open, setOpen] = React.useState(false)
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    if (state === "finish") {
      setOpen(true)
    }
  }, [state])

  const handleOpenChange = () => {
    setOpen((prev) => !prev)
  }

  React.useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return <Loading />
  }

  if (isMobile) {
    return <Mobile />
  }

  return (
    <div className="mx-auto flex h-screen w-full flex-col items-center justify-center">
      <div className="flex w-full max-w-2xl items-center justify-between px-4 text-start md:px-0">
        <CountDownTimer timeLeft={timeLeft} />
        <Settings />
      </div>
      <div className="relative mt-3 max-w-2xl px-4 text-2xl leading-relaxed break-all md:px-0">
        <GeneratedWords words={words} />
        <UserTypings words={words} userInput={typed} />
      </div>
      <RestartButton
        className={cn(
          "flex w-full max-w-2xl justify-end px-4 md:px-0",
          state === "finish" ? "mb-5" : "mt-8"
        )}
        onRestart={restart}
      />
      <Results
        open={open}
        onOpenChange={handleOpenChange}
        state={state}
        errors={errors}
        accuracyPercentage={calculateAccuracyPercentage(errors, totalTyped)}
        total={totalTyped}
        wpm={wpm}
      />
      <div className="fixed top-0 right-0 p-2">
        <ThemeToggle />
      </div>
      <Footer />
    </div>
  )
}
