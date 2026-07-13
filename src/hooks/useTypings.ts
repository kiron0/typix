import * as React from "react"
import { isKeyboardCodeAllowed } from "@/utils"

export function useTypings(enabled: boolean) {
  const [cursor, setCursor] = React.useState(0)
  const [typed, setTyped] = React.useState<string>("")
  const [totalTyped, setTotalTyped] = React.useState(0)

  const keydownHandler = React.useCallback(
    ({ key, code }: KeyboardEvent) => {
      if (!enabled || !isKeyboardCodeAllowed(code)) {
        return
      }

      switch (key) {
        case "Backspace":
          setTyped((prev) => prev.slice(0, -1))
          setCursor((cursor) => cursor - 1)
          setTotalTyped((total) => Math.max(0, total - 1))
          break
        default:
          setTyped((prev) => prev.concat(key))
          setCursor((cursor) => cursor + 1)
          setTotalTyped((total) => total + 1)
      }
    },
    [enabled]
  )

  const clearTyped = React.useCallback(() => {
    setTyped("")
    setCursor(0)
  }, [])

  const resetTotalTyped = React.useCallback(() => {
    setTotalTyped(0)
  }, [])

  React.useEffect(() => {
    window.addEventListener("keydown", keydownHandler)
    return () => {
      window.removeEventListener("keydown", keydownHandler)
    }
  }, [keydownHandler])

  return {
    typed,
    cursor,
    clearTyped,
    resetTotalTyped,
    totalTyped,
  }
}
