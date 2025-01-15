import TypingImg from "@/assets/typing-man.png";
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
import { formatPercentage } from "@/lib/utils";
import Image from "next/image";

interface ResultsProps {
  state: State;
  errors: number;
  accuracyPercentage: number;
  total: number;
  wpm: number;
  open?: boolean;
  onOpenChange?: () => void;
}

export default function Results({
  state,
  errors,
  accuracyPercentage,
  total,
  wpm,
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Result</DialogTitle>
          <DialogDescription>
            Your typing session has ended. Here are your results. Good job! 🎉
          </DialogDescription>
        </DialogHeader>
        <div>
          <Image
            src={TypingImg}
            alt="Typing Results"
            width={499}
            height={499}
            onContextMenu={(e) => e.preventDefault()}
            draggable={false}
            className="mx-auto mb-10 w-full select-none sm:w-72 md:w-80"
          />
          <div className="flex items-center justify-center gap-5 text-center">
            <p>
              WPM<span className="hidden sm:inline">:</span> {wpm.toFixed(0)}
            </p>
            <p>
              Accuracy<span className="hidden sm:inline">:</span>{" "}
              {formatPercentage(accuracyPercentage)}
            </p>
            <p className="text-red-500">
              Errors<span className="hidden sm:inline">:</span> {errors}
            </p>
            <p>
              Typed<span className="hidden sm:inline">:</span> {total}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
