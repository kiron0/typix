import * as React from "react"

import { cn } from "@/lib/utils"
import type { State } from "@/hooks/useEngine"

interface TypingTestProps {
  words: string
  typed: string
  state: State
  inputRef: React.RefObject<HTMLTextAreaElement | null>
  onChange: (value: string) => void
  onKeyDown: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void
  onFocus: () => void
}

export function TypingTest({
  words,
  typed,
  state,
  inputRef,
  onChange,
  onKeyDown,
  onFocus,
}: TypingTestProps) {
  return (
    <section aria-labelledby="typing-title" className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <h2 id="typing-title" className="text-sm font-medium">
          Typing test
        </h2>
        <p className="text-muted-foreground text-xs">
          {state === "ready" && "Tap or type to begin"}
          {state === "running" && "Typing"}
          {state === "paused" && "Paused"}
          {state === "finished" && "Finished"}
        </p>
      </div>
      <div
        className={cn(
          "bg-card relative min-h-40 cursor-text overflow-hidden rounded-xl border p-4 shadow-sm transition sm:min-h-52 sm:rounded-2xl sm:p-7",
          "focus-within:border-ring focus-within:ring-ring/30 focus-within:ring-4",
          state === "paused" && "opacity-60"
        )}
        onClick={() => inputRef.current?.focus()}
      >
        <p
          aria-hidden="true"
          className="text-base leading-7 tracking-tight whitespace-pre-wrap sm:text-xl sm:leading-8 lg:text-2xl lg:leading-10"
        >
          {words.split("").map((char, index) => {
            const actual = typed[index]
            const typedChar = index < typed.length
            const correct = actual === char
            const current = index === typed.length && state !== "finished"
            return (
              <span
                key={index}
                className={cn(
                  "text-muted-foreground/80 rounded-sm",
                  typedChar &&
                    correct &&
                    "text-emerald-600 dark:text-emerald-400",
                  typedChar &&
                    !correct &&
                    char !== " " &&
                    "bg-red-500/10 text-red-600 underline decoration-2 dark:text-red-400",
                  typedChar && !correct && char === " " && "bg-red-500/50",
                  current &&
                    "border-l-2 border-current motion-safe:animate-pulse"
                )}
              >
                {char}
              </span>
            )
          })}
          {typed.length === words.length && state !== "finished" && (
            <span className="border-l-2 border-current" />
          )}
        </p>
        <textarea
          ref={inputRef}
          value={typed}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          onFocus={onFocus}
          disabled={state === "paused" || state === "finished"}
          aria-label="Typing input. Type the displayed text."
          aria-describedby="typing-help"
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="absolute inset-0 z-10 h-full w-full resize-none opacity-0"
        />
      </div>
      <p id="typing-help" className="text-muted-foreground text-center text-xs">
        Backspace corrects text · Esc pauses · restart anytime
      </p>
    </section>
  )
}
