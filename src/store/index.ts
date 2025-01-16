import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface States {
  duration: number;
  wordCount: number;
}

interface Actions {
  setDuration: (duration: number) => void;
  setWordCount: (wordCount: number) => void;
}

const useKeyStore = create(
  persist<States & Actions>(
    (set) => ({
      duration: 30,
      wordCount: 20,
      setDuration: (duration) => set(() => ({ duration })),
      setWordCount: (wordCount) => set(() => ({ wordCount })),
    }),
    {
      name: "key-sprint",
      storage: createJSONStorage(() => window.localStorage),
    },
  ),
);

export default useKeyStore;
