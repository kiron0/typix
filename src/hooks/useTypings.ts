import * as React from "react"

export function useTypings(enabled: boolean, maxLength: number) {
  const [typed, setTyped] = React.useState("")
  const [keystrokes, setKeystrokes] = React.useState(0)

  const handleChange = React.useCallback(
    (value: string) => {
      if (!enabled) return
      const next = value.slice(0, maxLength)
      setKeystrokes(
        (count) => count + Math.max(1, Math.abs(next.length - typed.length))
      )
      setTyped(next)
    },
    [enabled, maxLength, typed.length]
  )

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (!enabled || event.isDefaultPrevented()) return
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.nativeEvent.isComposing
      )
        return
      if (event.key === "Enter") event.preventDefault()
    },
    [enabled]
  )

  const clearTyped = React.useCallback(() => {
    setTyped("")
    setKeystrokes(0)
  }, [])

  return {
    cursor: typed.length,
    typed,
    keystrokes,
    handleChange,
    handleKeyDown,
    clearTyped,
  }
}
