"use client"

import * as React from "react"
import { useKeyStore } from "@/store"
import { PauseIcon, PlayIcon } from "lucide-react"

import { usePersistStore } from "@/hooks/use-persist-store"
import { useEngine } from "@/hooks/useEngine"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { SiteHeader } from "@/components/site-header"

import { CountDownTimer } from "./count-down-timer"
import { Footer } from "./footer"
import { History } from "./history"
import { RestartButton } from "./restart-button"
import { Results } from "./results"
import { Settings } from "./settings"
import { TypingTest } from "./typing-test"

export function Home() {
  const engine = useEngine()
  const { focusInput, state } = engine
  const store = usePersistStore(useKeyStore, (value) => value)
  const [resultsOpen, setResultsOpen] = React.useState(false)

  React.useEffect(() => {
    if (state === "finished") setResultsOpen(true)
  }, [state])

  React.useEffect(() => {
    focusInput()
  }, [focusInput])

  const restart = () => {
    setResultsOpen(false)
    engine.restart()
  }

  const applySettings = (duration: number) => {
    setResultsOpen(false)
    engine.restart(duration)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === "Escape" &&
      (engine.state === "running" || engine.state === "paused")
    ) {
      event.preventDefault()
      engine.togglePause()
      return
    }
    engine.handleKeyDown(event)
  }

  const openSettings = () => {
    setResultsOpen(false)
    requestAnimationFrame(() =>
      document.getElementById("settings-trigger")?.click()
    )
  }

  const pauseForDialog = () => {
    if (engine.state === "running") engine.togglePause()
  }

  const status =
    engine.state === "ready"
      ? "Ready"
      : engine.state === "running"
        ? "Typing"
        : engine.state === "paused"
          ? "Paused"
          : "Finished"

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-7 sm:px-6 sm:py-16">
        <div className="mb-6 space-y-1.5 sm:mb-8 sm:space-y-2">
          <p className="text-muted-foreground text-xs font-medium sm:text-sm">
            Focused practice
          </p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
            How fast can you type?
          </h1>
          <p className="text-muted-foreground max-w-xl text-xs leading-5 sm:text-base sm:leading-6">
            Type naturally. Speed starts on your first character; accuracy
            matters more than rushing.
          </p>
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CountDownTimer timeLeft={engine.timeLeft} />
            <span className="bg-muted rounded-full px-2.5 py-1 text-xs font-medium">
              {status}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <History onDialogOpen={pauseForDialog} />
            <Settings onApply={applySettings} onDialogOpen={pauseForDialog} />
            {(engine.state === "running" || engine.state === "paused") && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={engine.togglePause}
                    aria-label={
                      engine.state === "paused" ? "Resume test" : "Pause test"
                    }
                  >
                    {engine.state === "paused" ? <PlayIcon /> : <PauseIcon />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {engine.state === "paused" ? "Resume" : "Pause"}
                </TooltipContent>
              </Tooltip>
            )}
            <RestartButton onRestart={restart} />
          </div>
        </div>

        <div
          className="bg-muted mb-5 h-1.5 overflow-hidden rounded-full"
          aria-hidden="true"
        >
          <div
            className="bg-primary h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: engine.progress + "%" }}
          />
        </div>

        {store?.liveStats && engine.state !== "ready" && (
          <div
            className="text-muted-foreground mb-3 flex gap-4 text-xs"
            aria-live="polite"
          >
            <span>
              <strong className="text-foreground">
                {engine.wpm.toFixed(0)}
              </strong>{" "}
              WPM
            </span>
            <span>
              <strong className="text-foreground">
                {engine.accuracy.toFixed(0)}%
              </strong>{" "}
              accuracy
            </span>
          </div>
        )}

        <TypingTest
          words={engine.words}
          typed={engine.typed}
          state={engine.state}
          inputRef={engine.inputRef}
          onChange={engine.onInputChange}
          onKeyDown={onKeyDown}
          onFocus={() => undefined}
        />

        {engine.state === "finished" && (
          <div className="mt-5 flex justify-center">
            <Results
              open={resultsOpen}
              onOpenChange={setResultsOpen}
              wpm={engine.wpm}
              rawWpm={engine.rawWpm}
              accuracy={engine.accuracy}
              errors={engine.errors}
              total={engine.totalTyped}
              keystrokes={engine.keystrokes}
              elapsed={engine.elapsed}
              onRestart={restart}
              onChangeSettings={openSettings}
            />
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
