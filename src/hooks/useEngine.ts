import { countErrors, debug } from "@/lib/utils";
import useKeyStore from "@/store";
import { useCallback, useEffect, useState } from "react";
import usePersistStore from "./use-persist-store";
import useCountdown from "./useCountdown";
import useTypings from "./useTypings";
import useWords from "./useWords";

export type State = "start" | "run" | "finish";

const useEngine = () => {
  const store = usePersistStore(useKeyStore, (state) => state);

  const [state, setState] = useState<State>("start");
  const { timeLeft, startCountdown, resetCountdown } = useCountdown(
    store?.duration ?? 30,
  );
  const { words, updateWords } = useWords(store?.wordCount ?? 10);
  const { cursor, typed, clearTyped, totalTyped, resetTotalTyped } = useTypings(
    state !== "finish",
  );
  const [errors, setErrors] = useState(0);

  const isStarting = state === "start" && cursor > 0;
  const areWordsFinished = cursor === words.length;

  const restart = useCallback(() => {
    debug("restarting...");
    resetCountdown();
    resetTotalTyped();
    setState("start");
    setErrors(0);
    updateWords();
    clearTyped();
  }, [clearTyped, updateWords, resetCountdown, resetTotalTyped]);

  const sumErrors = useCallback(() => {
    debug(`cursor: ${cursor} - words.length: ${words.length}`);
    const wordsReached = words.substring(0, Math.min(cursor, words.length));
    setErrors((prevErrors) => prevErrors + countErrors(typed, wordsReached));
  }, [typed, words, cursor]);

  const calculateWPM = (totalTyped: number, timeInMinutes: number) => {
    return totalTyped / 5 / timeInMinutes;
  };

  const wordPerMinute = calculateWPM(totalTyped, (store?.duration ?? 30) / 60);

  const wordCount = words.split(" ").length;

  useEffect(() => {
    if (isStarting) {
      setState("run");
      startCountdown();
    }
  }, [isStarting, startCountdown]);

  useEffect(() => {
    if (!timeLeft && state === "run") {
      debug("time is up...");
      setState("finish");
      sumErrors();
    }
  }, [timeLeft, state, sumErrors]);

  useEffect(() => {
    if (areWordsFinished) {
      debug("words are finished...");
      sumErrors();
      updateWords();
      clearTyped();
    }
  }, [clearTyped, areWordsFinished, updateWords, sumErrors]);

  useEffect(() => {
    updateWords();
  }, [store?.wordCount, updateWords]);

  useEffect(() => {
    resetCountdown();
  }, [store?.duration, resetCountdown]);

  return {
    state,
    words,
    typed,
    errors,
    restart,
    timeLeft,
    totalTyped,
    wpm: wordPerMinute,
    wordCount,
  };
};

export default useEngine;
