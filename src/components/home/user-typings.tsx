import { cn } from "@/lib/utils";
import Caret from "./caret";

interface UserTypingsProps {
  userInput: string;
  words: string;
  className?: string;
}

export default function UserTypings({
  userInput,
  words,
  className,
}: UserTypingsProps) {
  const typedCharacters = userInput.split("");

  return (
    <div className={className}>
      {typedCharacters.map((char, index) => (
        <Character
          key={`${char}_${index}`}
          actual={char}
          expected={words[index]}
        />
      ))}
      <Caret />
    </div>
  );
}

interface CharacterProps {
  actual: string;
  expected: string;
}

const Character = ({ actual, expected }: CharacterProps) => {
  const isCorrect = actual === expected;
  const isWhiteSpace = expected === " ";

  return (
    <span
      className={cn("select-none", {
        "text-red-500": !isCorrect && !isWhiteSpace,
        "text-green-400 dark:text-yellow-400": isCorrect && !isWhiteSpace,
        "bg-red-500": !isCorrect && isWhiteSpace,
      })}
    >
      {expected}
    </span>
  );
};
