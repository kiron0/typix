import { cn } from "@/lib/utils"

export function CountDownTimer({ timeLeft }: { timeLeft: number }) {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const display = minutes + ":" + seconds.toString().padStart(2, "0")
  return (
    <div
      className={cn(
        "font-mono text-xl font-bold tabular-nums sm:text-2xl",
        timeLeft <= 10 && "text-amber-600 dark:text-amber-400"
      )}
      aria-label={timeLeft + " seconds remaining"}
    >
      {display}
    </div>
  )
}
