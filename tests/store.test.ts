import { useKeyStore, type SessionResult } from "@/store"
import { beforeEach, describe, expect, it } from "vitest"

describe("useKeyStore", () => {
  beforeEach(() => {
    useKeyStore.setState({
      duration: 30,
      wordCount: 30,
      mode: "words",
      customText: "",
      liveStats: false,
      sound: false,
      history: [],
    })
  })

  it("should have initial default state", () => {
    const state = useKeyStore.getState()
    expect(state.duration).toBe(30)
    expect(state.wordCount).toBe(30)
    expect(state.mode).toBe("words")
    expect(state.customText).toBe("")
    expect(state.liveStats).toBe(false)
    expect(state.sound).toBe(false)
    expect(state.history).toEqual([])
  })

  it("should update duration with setDuration", () => {
    useKeyStore.getState().setDuration(60)
    expect(useKeyStore.getState().duration).toBe(60)
  })

  it("should update word count with setWordCount", () => {
    useKeyStore.getState().setWordCount(50)
    expect(useKeyStore.getState().wordCount).toBe(50)
  })

  it("should update partial settings with setSettings", () => {
    useKeyStore.getState().setSettings({
      mode: "quotes",
      liveStats: true,
      sound: true,
    })
    const state = useKeyStore.getState()
    expect(state.mode).toBe("quotes")
    expect(state.liveStats).toBe(true)
    expect(state.sound).toBe(true)
  })

  it("should add result to history and maintain maximum 20 items", () => {
    const createResult = (id: string): SessionResult => ({
      id,
      createdAt: new Date().toISOString(),
      duration: 30,
      elapsed: 30,
      mode: "words",
      wpm: 60,
      rawWpm: 65,
      accuracy: 95,
      errors: 2,
      typed: 150,
    })

    useKeyStore.getState().addResult(createResult("res-1"))
    expect(useKeyStore.getState().history).toHaveLength(1)
    expect(useKeyStore.getState().history[0].id).toBe("res-1")

    // Add 25 results
    for (let i = 2; i <= 25; i++) {
      useKeyStore.getState().addResult(createResult(`res-${i}`))
    }

    const history = useKeyStore.getState().history
    expect(history).toHaveLength(20)
    expect(history[0].id).toBe("res-25")
  })

  it("should clear history with clearHistory", () => {
    const mockResult: SessionResult = {
      id: "res-1",
      createdAt: new Date().toISOString(),
      duration: 30,
      elapsed: 30,
      mode: "words",
      wpm: 60,
      rawWpm: 65,
      accuracy: 95,
      errors: 2,
      typed: 150,
    }

    useKeyStore.getState().addResult(mockResult)
    expect(useKeyStore.getState().history).toHaveLength(1)

    useKeyStore.getState().clearHistory()
    expect(useKeyStore.getState().history).toEqual([])
  })
})
