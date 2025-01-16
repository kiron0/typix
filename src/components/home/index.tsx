"use client";

import NotSupportImg from "@/assets/not-supported.webp";
import CountDownTimer from "@/components/home/count-down-timer";
import GeneratedWords from "@/components/home/generated-words";
import RestartButton from "@/components/home/restart-button";
import Results from "@/components/home/results";
import UserTypings from "@/components/home/user-typings";
import WordsContainer from "@/components/home/words-container";
import { useIsMobile } from "@/hooks/use-mobile";
import useEngine from "@/hooks/useEngine";
import { calculateAccuracyPercentage, cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const isMobile = useIsMobile();
  const { words, typed, timeLeft, errors, state, restart, totalTyped, wpm } =
    useEngine();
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
    return null;
  }

  if (isMobile) {
    return (
      <div className="flex h-[90vh] w-full flex-col items-center justify-center">
        <Image
          src={NotSupportImg}
          alt="Not Supported"
          width={450}
          height={450}
          onContextMenu={(e) => e.preventDefault()}
          draggable={false}
          className="mx-auto mb-5 w-72 select-none"
        />
        <h1 className="text-balance text-center text-xl font-bold">
          This app is not supported on mobile devices.
        </h1>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center">
      <CountDownTimer timeLeft={timeLeft} />
      <WordsContainer>
        <GeneratedWords words={words} />
        <UserTypings words={words} userInput={typed} />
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
  );
}
