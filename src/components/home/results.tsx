import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { State } from "@/hooks/useEngine";
import { cn, formatPercentage } from "@/lib/utils";

interface ResultsProps {
  state: State;
  errors: number;
  accuracyPercentage: number;
  total: number;
  wpm: number;
  className?: string;
  open?: boolean;
  onOpenChange?: () => void;
}

export default function Results({
  state,
  errors,
  accuracyPercentage,
  total,
  wpm,
  className,
  open,
  onOpenChange: handleOpenChange,
}: ResultsProps) {
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {state === "finish" && (
        <DialogTrigger asChild>
          <Button size="sm" variant="rainbow">
            Show Results
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Result</DialogTitle>
          <DialogDescription>
            {state === "finish" ? "You have finished typing!" : "Typing..."}
          </DialogDescription>
        </DialogHeader>
        <div className={cn(className)}>
          <p>WPM: {wpm.toFixed(0)}</p>
          <p>Accuracy: {formatPercentage(accuracyPercentage)}</p>
          <p className="text-red-500">Errors: {errors}</p>
          <p>Typed: {total}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
