"use client";

import CountDownTimer from "@/components/home/count-down-timer";
import GeneratedWords from "@/components/home/generated-words";
import RestartButton from "@/components/home/restart-button";
import Results from "@/components/home/results";
import UserTypings from "@/components/home/user-typings";
import WordsContainer from "@/components/home/words-container";
import useEngine from "@/hooks/useEngine";
import { calculateAccuracyPercentage, cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function Home() {
  const { words, typed, timeLeft, errors, state, restart, totalTyped, wpm } =
    useEngine();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (state === "finish") {
      setOpen(true);
    }
  }, [state]);

  const handleOpenChange = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      <div className="flex h-screen w-full flex-col items-center justify-center">
        <CountDownTimer timeLeft={timeLeft} />
        <WordsContainer>
          <GeneratedWords key={words} words={words} />
          <UserTypings
            className="absolute inset-0 px-4 md:px-0"
            words={words}
            userInput={typed}
          />
        </WordsContainer>
        <RestartButton
          className={cn(
            "flex w-full max-w-2xl justify-end px-4 md:px-0",
            state === "finish" ? "mb-5" : "mt-8",
          )}
          onRestart={restart}
        />
        <Results
          open={open}
          onOpenChange={handleOpenChange}
          state={state}
          errors={errors}
          accuracyPercentage={calculateAccuracyPercentage(errors, totalTyped)}
          total={totalTyped}
          wpm={wpm}
        />
      </div>
    </>
  );
}
