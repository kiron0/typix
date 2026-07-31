import { act, renderHook } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { useWords } from "@/hooks/useWords"

describe("useWords", () => {
  it("should return custom text when mode is custom", () => {
    const { result } = renderHook(() =>
      useWords(10, "custom", "The quick brown fox")
    )
    expect(result.current.words).toBe("The quick brown fox")
  })

  it("should return a quote when mode is quotes", () => {
    const { result } = renderHook(() => useWords(10, "quotes", ""))
    expect(result.current.words.length).toBeGreaterThan(0)
    expect(typeof result.current.words).toBe("string")
  })

  it("should generate difficult words when mode is difficult", () => {
    const { result } = renderHook(() => useWords(5, "difficult", ""))
    const generated = result.current.words.split(" ")
    expect(generated).toHaveLength(5)
  })

  it("should generate random words when mode is words", () => {
    const { result } = renderHook(() => useWords(10, "words", ""))
    expect(result.current.words.length).toBeGreaterThan(0)
  })

  it("should update words when updateWords is called", () => {
    const { result } = renderHook(() => useWords(10, "words", ""))

    act(() => {
      result.current.updateWords()
    })

    expect(typeof result.current.words).toBe("string")
  })
})
