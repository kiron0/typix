import * as React from "react"
import { useKeyStore } from "@/store"
import { calculateAccuracyPercentage, countErrors } from "@/utils"

import { usePersistStore } from "./use-persist-store"
import { useCountdown } from "./useCountdown"
import { useTypings } from "./useTypings"
import { useWords } from "./useWords"

export type State = "ready" | "running" | "paused" | "finished"

export function useEngine() {
  const store = usePersistStore(useKeyStore, (value) => value)
  const duration = store?.duration ?? 30
  const wordCount = store?.wordCount ?? 30
  const mode = store?.mode ?? "words"
  const customText = store?.customText ?? ""

  const [state, setState] = React.useState<State>("ready")
  const savedResultRef = React.useRef(false)
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const { words, updateWords } = useWords(wordCount, mode, customText)
  const { timeLeft, elapsed, startCountdown, pauseCountdown, resetCountdown } =
    useCountdown(duration)
  const { cursor, typed, keystrokes, handleChange, handleKeyDown, clearTyped } =
    useTypings(state !== "finished" && state !== "paused", words.length)

  const errors = React.useMemo(
    () => countErrors(typed, words.slice(0, typed.length)),
    [typed, words]
  )
  const accuracy = calculateAccuracyPercentage(errors, typed.length)
  const minutes = Math.max(elapsed, 1) / 60
  const rawWpm = typed.length / 5 / minutes
  const wpm = Math.max(0, (typed.length - errors) / 5 / minutes)
  const progress = duration > 0 ? ((duration - timeLeft) / duration) * 100 : 0

  const focusInput = React.useCallback(() => inputRef.current?.focus(), [])

  const restart = React.useCallback(
    (nextDuration?: number) => {
      pauseCountdown()
      resetCountdown(nextDuration)
      clearTyped()
      updateWords()
      savedResultRef.current = false
      setState("ready")
      requestAnimationFrame(focusInput)
    },
    [clearTyped, focusInput, pauseCountdown, resetCountdown, updateWords]
  )

  const finish = React.useCallback(() => {
    pauseCountdown()
    setState("finished")
  }, [pauseCountdown])

  const togglePause = React.useCallback(() => {
    if (state === "running") {
      pauseCountdown()
      setState("paused")
    } else if (state === "paused") {
      startCountdown()
      setState("running")
      requestAnimationFrame(focusInput)
    }
  }, [focusInput, pauseCountdown, startCountdown, state])

  const onInputChange = React.useCallback(
    (value: string) => {
      if (state === "ready" && value.length > 0) {
        setState("running")
        startCountdown()
      }
      handleChange(value)
    },
    [handleChange, startCountdown, state]
  )

  React.useEffect(() => {
    if (
      state === "running" &&
      (timeLeft === 0 || (words.length > 0 && cursor >= words.length))
    ) {
      finish()
    }
  }, [cursor, finish, state, timeLeft, words.length])

  React.useEffect(() => {
    if (
      state !== "finished" ||
      savedResultRef.current ||
      typed.length === 0 ||
      !store
    )
      return
    savedResultRef.current = true
    store.addResult({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      duration,
      elapsed,
      mode,
      wpm,
      rawWpm,
      accuracy,
      errors,
      typed: typed.length,
    })
  }, [
    accuracy,
    duration,
    elapsed,
    errors,
    mode,
    rawWpm,
    state,
    store,
    typed.length,
    wpm,
  ])

  React.useEffect(() => {
    if (!store?.sound || state !== "running" || timeLeft > 10 || timeLeft <= 0)
      return
    const context = new AudioContext()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.connect(gain)
    gain.connect(context.destination)
    gain.gain.value = 0.025
    oscillator.frequency.value = 520
    oscillator.start()
    oscillator.stop(context.currentTime + 0.04)
    return () => void context.close()
  }, [state, store?.sound, timeLeft])

  return {
    state,
    words,
    typed,
    errors,
    accuracy,
    restart,
    finish,
    togglePause,
    timeLeft,
    elapsed,
    duration,
    totalTyped: typed.length,
    keystrokes,
    wpm,
    rawWpm,
    progress,
    inputRef,
    focusInput,
    onInputChange,
    handleKeyDown,
  }
}
