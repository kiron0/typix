"use client";

import CountDownTimer from "@/components/home/count-down-timer";
import GeneratedWords from "@/components/home/generated-words";
import RestartButton from "@/components/home/restart-button";
import Results from "@/components/home/results";
import UserTypings from "@/components/home/user-typings";
import { useIsMobile } from "@/hooks/use-mobile";
import useEngine from "@/hooks/useEngine";
import { calculateAccuracyPercentage, cn } from "@/lib/utils";
import { Shell } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "../theme-toggle";
import Mobile from "./mobile";
import Settings from "./settings";

export default function Home() {
  const isMobile = useIsMobile();

  const {
    words,
    wordCount,
    typed,
    timeLeft,
    errors,
    state,
    restart,
    totalTyped,
    wpm,
  } = useEngine();

  const [open, setOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (state === "finish") {
      setOpen(true);
    }
  }, [state]);

  const handleOpenChange = () => {
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Shell size={24} className="animate-spin" />
      </div>
    );
  }

  if (isMobile) {
    return <Mobile />;
  }

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center">
      <div className="flex w-full max-w-2xl items-center justify-between px-4 text-start md:px-0">
        <CountDownTimer timeLeft={timeLeft} />
        <Settings timeLeft={timeLeft} wordCount={wordCount} />
      </div>
      <div className="relative mt-3 max-w-2xl px-4 text-2xl leading-relaxed break-all md:px-0">
        <GeneratedWords words={words} />
        <UserTypings words={words} userInput={typed} />
      </div>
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
      <div className="fixed top-0 right-0 p-2">
        <ThemeToggle />
      </div>
      <div className="fixed right-0 bottom-0 left-0 space-y-1 p-4 text-center">
        <p className="text-center text-[10px] font-semibold md:text-xs">
          Developed by{" "}
          <a
            href="https://toufiqhasankiron.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 dark:text-yellow-400"
          >
            Toufiq Hasan Kiron
          </a>
        </p>
      </div>
    </div>
  );
}
