import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { useCountdown } from "@/hooks/useCountdown"

describe("useCountdown", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("should initialize with given duration and 0 elapsed", () => {
    const { result } = renderHook(() => useCountdown(30))
    expect(result.current.timeLeft).toBe(30)
    expect(result.current.elapsed).toBe(0)
  })

  it("should count down when startCountdown is called", () => {
    const { result } = renderHook(() => useCountdown(30))

    act(() => {
      result.current.startCountdown()
    })

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(result.current.timeLeft).toBe(27)
    expect(result.current.elapsed).toBe(3)
  })

  it("should pause countdown when pauseCountdown is called", () => {
    const { result } = renderHook(() => useCountdown(30))

    act(() => {
      result.current.startCountdown()
    })

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(result.current.timeLeft).toBe(28)

    act(() => {
      result.current.pauseCountdown()
    })

    act(() => {
      vi.advanceTimersByTime(2000)
    })

    expect(result.current.timeLeft).toBe(28)
  })

  it("should reset countdown when resetCountdown is called", () => {
    const { result } = renderHook(() => useCountdown(30))

    act(() => {
      result.current.startCountdown()
    })

    act(() => {
      vi.advanceTimersByTime(5000)
    })

    expect(result.current.timeLeft).toBe(25)

    act(() => {
      result.current.resetCountdown(60)
    })

    expect(result.current.timeLeft).toBe(60)
    expect(result.current.elapsed).toBe(-30)
  })

  it("should stop automatically when timeLeft reaches 0", () => {
    const { result } = renderHook(() => useCountdown(5))

    act(() => {
      result.current.startCountdown()
    })

    act(() => {
      vi.advanceTimersByTime(10000)
    })

    expect(result.current.timeLeft).toBe(0)
    expect(result.current.elapsed).toBe(5)
  })
})
