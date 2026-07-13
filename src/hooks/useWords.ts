import * as React from "react"
import type { PracticeMode } from "@/store"
import { faker } from "@faker-js/faker"

const quotes = [
  "The secret of getting ahead is getting started.",
  "Great things are done by a series of small things brought together.",
  "Success is the sum of small efforts repeated day in and day out.",
  "It always seems impossible until it is done.",
]

const difficultWords = [
  "accommodate",
  "acknowledgment",
  "conscientious",
  "entrepreneur",
  "miscellaneous",
  "pronunciation",
  "rhythm",
  "separate",
  "supersede",
  "questionnaire",
]

const generateWords = (
  count: number,
  mode: PracticeMode,
  customText: string
) => {
  if (mode === "custom" && customText.trim()) return customText.trim()
  if (mode === "quotes") return faker.helpers.arrayElement(quotes)
  if (mode === "difficult") {
    return Array.from({ length: count }, () =>
      faker.helpers.arrayElement(difficultWords)
    ).join(" ")
  }

  const words = faker.word
    .words(count)
    .toLowerCase()
    .replace(/[^a-z ]/g, "")
    .split(" ")
    .filter(Boolean)
  if (mode === "numbers") {
    return words
      .map((word, index) =>
        index % 4 === 3
          ? word + " " + faker.number.int({ min: 1, max: 999 })
          : word
      )
      .join(" ")
  }
  if (mode === "punctuation") {
    return words
      .map((word, index) =>
        index === words.length - 1
          ? word + "."
          : index % 6 === 5
            ? word + ","
            : word
      )
      .join(" ")
  }
  return words.join(" ")
}

export function useWords(
  count: number,
  mode: PracticeMode,
  customText: string
) {
  const [words, setWords] = React.useState("")
  const updateWords = React.useCallback(
    () => setWords(generateWords(count, mode, customText)),
    [count, customText, mode]
  )
  React.useEffect(() => updateWords(), [updateWords])
  return { words, updateWords }
}
