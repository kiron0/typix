import * as React from "react"

export function useCountdown(duration: number) {
  const [timeLeft, setTimeLeft] = React.useState(duration)
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null)

  const pauseCountdown = React.useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = null
  }, [])

  const startCountdown = React.useCallback(() => {
    if (timeLeft > 0 && intervalRef.current == null) {
      intervalRef.current = setInterval(
        () => setTimeLeft((time) => Math.max(0, time - 1)),
        1000
      )
    }
  }, [timeLeft])

  const resetCountdown = React.useCallback(
    (nextDuration = duration) => {
      pauseCountdown()
      setTimeLeft(nextDuration)
    },
    [duration, pauseCountdown]
  )

  React.useEffect(() => {
    if (timeLeft === 0) pauseCountdown()
  }, [pauseCountdown, timeLeft])

  React.useEffect(() => pauseCountdown, [pauseCountdown])

  return {
    timeLeft,
    elapsed: duration - timeLeft,
    startCountdown,
    pauseCountdown,
    resetCountdown,
  }
}
