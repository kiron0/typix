import {
  calculateAccuracyPercentage,
  countErrors,
  formatPercentage,
  isKeyboardCodeAllowed,
} from "@/utils"
import { describe, expect, it } from "vitest"

import { cn } from "@/lib/utils"

describe("isKeyboardCodeAllowed", () => {
  it("should return true for Key codes", () => {
    expect(isKeyboardCodeAllowed("KeyA")).toBe(true)
    expect(isKeyboardCodeAllowed("KeyZ")).toBe(true)
  })

  it("should return true for Digit codes", () => {
    expect(isKeyboardCodeAllowed("Digit0")).toBe(true)
    expect(isKeyboardCodeAllowed("Digit9")).toBe(true)
  })

  it("should return true for Backspace and Space", () => {
    expect(isKeyboardCodeAllowed("Backspace")).toBe(true)
    expect(isKeyboardCodeAllowed("Space")).toBe(true)
  })

  it("should return false for modifier and special keys", () => {
    expect(isKeyboardCodeAllowed("ShiftLeft")).toBe(false)
    expect(isKeyboardCodeAllowed("ControlLeft")).toBe(false)
    expect(isKeyboardCodeAllowed("AltRight")).toBe(false)
    expect(isKeyboardCodeAllowed("Tab")).toBe(false)
    expect(isKeyboardCodeAllowed("Escape")).toBe(false)
    expect(isKeyboardCodeAllowed("Enter")).toBe(false)
  })
})

describe("countErrors", () => {
  it("should return 0 when actual matches expected perfectly", () => {
    expect(countErrors("hello world", "hello world")).toBe(0)
  })

  it("should count character mismatches", () => {
    expect(countErrors("hallo world", "hello world")).toBe(1)
    expect(countErrors("hallo wurld", "hello world")).toBe(2)
  })

  it("should count missing characters as errors when actual is shorter", () => {
    expect(countErrors("hello", "hello world")).toBe(6)
  })
})

describe("calculateAccuracyPercentage", () => {
  it("should return 0 when total is 0", () => {
    expect(calculateAccuracyPercentage(0, 0)).toBe(0)
  })

  it("should calculate 100% accuracy when 0 errors", () => {
    expect(calculateAccuracyPercentage(0, 50)).toBe(100)
  })

  it("should calculate correct percentage for partial accuracy", () => {
    expect(calculateAccuracyPercentage(5, 50)).toBe(90)
    expect(calculateAccuracyPercentage(25, 50)).toBe(50)
  })
})

describe("formatPercentage", () => {
  it("should format numbers rounded to zero decimal places with % suffix", () => {
    expect(formatPercentage(95.4)).toBe("95%")
    expect(formatPercentage(99.6)).toBe("100%")
    expect(formatPercentage(100)).toBe("100%")
    expect(formatPercentage(0)).toBe("0%")
  })
})

describe("cn utility", () => {
  it("should merge basic class names", () => {
    expect(cn("bg-red-500", "text-white")).toBe("bg-red-500 text-white")
  })

  it("should handle conditional and falsy classes", () => {
    expect(cn("bg-red-500", false && "hidden", null, undefined, "p-4")).toBe(
      "bg-red-500 p-4"
    )
  })

  it("should override conflicting tailwind classes", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4")
  })
})
