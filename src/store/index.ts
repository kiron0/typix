import { Config } from "@/config"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

export type PracticeMode =
  "words" | "punctuation" | "numbers" | "quotes" | "difficult" | "custom"

export interface SessionResult {
  id: string
  createdAt: string
  duration: number
  elapsed: number
  mode: PracticeMode
  wpm: number
  rawWpm: number
  accuracy: number
  errors: number
  typed: number
}

export interface PracticeSettings {
  duration: number
  wordCount: number
  mode: PracticeMode
  customText: string
  liveStats: boolean
  sound: boolean
}

interface States extends PracticeSettings {
  history: SessionResult[]
}

interface Actions {
  setSettings: (settings: Partial<PracticeSettings>) => void
  setDuration: (duration: number) => void
  setWordCount: (wordCount: number) => void
  addResult: (result: SessionResult) => void
  clearHistory: () => void
}

export const useKeyStore = create<States & Actions>()(
  persist(
    (set) => ({
      duration: 30,
      wordCount: 30,
      mode: "words" as PracticeMode,
      customText: "",
      liveStats: false,
      sound: false,
      history: [],
      setSettings: (settings) => set(settings),
      setDuration: (duration) => set({ duration }),
      setWordCount: (wordCount) => set({ wordCount }),
      addResult: (result) =>
        set((state) => ({
          history: [result, ...state.history].slice(0, 20),
        })),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: Config.title.toLowerCase(),
      storage: createJSONStorage(() => window.localStorage),
      version: 2,
    }
  )
)
