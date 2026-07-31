import React from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TooltipProvider } from "@/components/ui/tooltip"
import { Caret } from "@/components/home/caret"
import { CountDownTimer } from "@/components/home/count-down-timer"
import { GeneratedWords } from "@/components/home/generated-words"
import { RestartButton } from "@/components/home/restart-button"

describe("Caret Component", () => {
  it("renders without crashing", () => {
    const { container } = render(<Caret />)
    expect(container.firstChild).toBeInTheDocument()
  })
})

describe("CountDownTimer Component", () => {
  it("formats time correctly for normal state", () => {
    render(<CountDownTimer timeLeft={90} />)
    expect(screen.getByText("1:30")).toBeInTheDocument()
    expect(screen.getByLabelText("90 seconds remaining")).toBeInTheDocument()
  })

  it("formats time correctly for single digit seconds", () => {
    render(<CountDownTimer timeLeft={65} />)
    expect(screen.getByText("1:05")).toBeInTheDocument()
  })

  it("applies warning style when timeLeft <= 10", () => {
    render(<CountDownTimer timeLeft={5} />)
    const element = screen.getByText("0:05")
    expect(element).toHaveClass("text-amber-600")
  })
})

describe("RestartButton Component", () => {
  it("renders restart button and triggers onRestart callback", () => {
    const handleRestart = vi.fn()
    render(
      <TooltipProvider>
        <RestartButton onRestart={handleRestart} />
      </TooltipProvider>
    )

    const button = screen.getByRole("button", { name: /restart test/i })
    expect(button).toBeInTheDocument()

    fireEvent.click(button)
    expect(handleRestart).toHaveBeenCalledTimes(1)
  })
})

describe("GeneratedWords Component", () => {
  it("renders given words text", () => {
    render(<GeneratedWords words="the quick brown fox" />)
    expect(screen.getByText("the quick brown fox")).toBeInTheDocument()
  })
})
