interface CountDownTimerProps {
  timeLeft: number;
}

export default function CountDownTimer({ timeLeft }: CountDownTimerProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const minuteLabel = minutes === 1 ? "minute" : "minutes";
  const secondLabel = seconds === 1 ? "second" : "seconds";

  const displayMinutes = minutes > 0;
  const displaySeconds = seconds > 0 || minutes === 0;

  return (
    <div className="w-full max-w-2xl px-4 text-start md:px-0">
      <h2 className="font-medium text-green-400 dark:text-yellow-400">
        Time: {displayMinutes && `${minutes} ${minuteLabel}`}
        {displayMinutes && displaySeconds && " and "}
        {displaySeconds && `${seconds} ${secondLabel}`}
      </h2>
    </div>
  );
}
