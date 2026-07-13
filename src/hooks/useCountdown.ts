import * as React from "react"

export function useCountdown(duration: number) {
  const [timeLeft, setTimeLeft] = React.useState(duration)
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null)
  const hasTimerEnded = timeLeft <= 0

  const startCountdown = React.useCallback(() => {
    if (!hasTimerEnded && intervalRef.current == null) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTimeLeft) => prevTimeLeft - 1)
      }, 1000)
    }
  }, [hasTimerEnded])

  const resetCountdown = React.useCallback(() => {
    clearInterval(intervalRef.current!)
    intervalRef.current = null
    setTimeLeft(duration)
  }, [duration])

  React.useEffect(() => {
    if (hasTimerEnded) {
      clearInterval(intervalRef.current!)
      intervalRef.current = null
    }
  }, [hasTimerEnded])

  React.useEffect(() => {
    return () => clearInterval(intervalRef.current!)
  }, [])

  return { timeLeft, startCountdown, resetCountdown }
}
