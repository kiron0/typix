import { isKeyboardCodeAllowed } from "@/lib/utils";
import * as React from "react";

const useTypings = (enabled: boolean) => {
  const [cursor, setCursor] = React.useState(0);
  const [typed, setTyped] = React.useState<string>("");
  const totalTyped = React.useRef(0);

  const keydownHandler = React.useCallback(
    ({ key, code }: KeyboardEvent) => {
      if (!enabled || !isKeyboardCodeAllowed(code)) {
        return;
      }

      switch (key) {
        case "Backspace":
          setTyped((prev) => prev.slice(0, -1));
          setCursor((cursor) => cursor - 1);
          totalTyped.current -= 1;
          break;
        default:
          setTyped((prev) => prev.concat(key));
          setCursor((cursor) => cursor + 1);
          totalTyped.current += 1;
      }
    },
    [enabled],
  );

  const clearTyped = React.useCallback(() => {
    setTyped("");
    setCursor(0);
  }, []);

  const resetTotalTyped = React.useCallback(() => {
    totalTyped.current = 0;
  }, []);

  React.useEffect(() => {
    window.addEventListener("keydown", keydownHandler);
    return () => {
      window.removeEventListener("keydown", keydownHandler);
    };
  }, [keydownHandler]);

  return {
    typed,
    cursor,
    clearTyped,
    resetTotalTyped,
    totalTyped: totalTyped.current > 0 ? totalTyped.current : 0,
  };
};

export default useTypings;
