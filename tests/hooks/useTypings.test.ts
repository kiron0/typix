import { act, renderHook } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { useTypings } from "@/hooks/useTypings"

describe("useTypings", () => {
  it("should initialize with empty state", () => {
    const { result } = renderHook(() => useTypings(true, 50))

    expect(result.current.typed).toBe("")
    expect(result.current.cursor).toBe(0)
    expect(result.current.keystrokes).toBe(0)
  })

  it("should update typed value and keystrokes on change when enabled", () => {
    const { result } = renderHook(() => useTypings(true, 50))

    act(() => {
      result.current.handleChange("hello")
    })

    expect(result.current.typed).toBe("hello")
    expect(result.current.cursor).toBe(5)
    expect(result.current.keystrokes).toBe(5)
  })

  it("should limit typed string length to maxLength", () => {
    const { result } = renderHook(() => useTypings(true, 5))

    act(() => {
      result.current.handleChange("hello world")
    })

    expect(result.current.typed).toBe("hello")
    expect(result.current.cursor).toBe(5)
  })

  it("should not update state when enabled is false", () => {
    const { result } = renderHook(() => useTypings(false, 50))

    act(() => {
      result.current.handleChange("hello")
    })

    expect(result.current.typed).toBe("")
    expect(result.current.keystrokes).toBe(0)
  })

  it("should clear typed text and reset keystrokes with clearTyped", () => {
    const { result } = renderHook(() => useTypings(true, 50))

    act(() => {
      result.current.handleChange("hello")
    })

    expect(result.current.typed).toBe("hello")
    expect(result.current.keystrokes).toBe(5)

    act(() => {
      result.current.clearTyped()
    })

    expect(result.current.typed).toBe("")
    expect(result.current.cursor).toBe(0)
    expect(result.current.keystrokes).toBe(0)
  })
})
