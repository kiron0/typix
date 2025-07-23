import * as React from "react"
import { faker } from "@faker-js/faker"

const generateWords = (count: number) => {
  return faker.word
    .words(count)
    .toLowerCase()
    .replace(/[^a-z ]/g, "")
}

export function useWords(count: number) {
  const [words, setWords] = React.useState<string>(generateWords(count))

  const updateWords = React.useCallback(() => {
    setWords(generateWords(count))
  }, [count])

  return { words, updateWords }
}
