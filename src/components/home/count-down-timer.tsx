interface CountDownTimerProps {
  timeLeft: number;
}

export default function CountDownTimer({ timeLeft }: CountDownTimerProps) {
  return (
    <div>
      <h2 className="font-medium text-yellow-400">Time: {timeLeft}s</h2>
    </div>
  );
}
