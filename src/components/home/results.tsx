"use client"

import * as React from "react"
import {
  ClipboardIcon,
  GaugeIcon,
  RotateCcwIcon,
  SettingsIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface ResultsProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  wpm: number
  rawWpm: number
  accuracy: number
  errors: number
  total: number
  keystrokes: number
  elapsed: number
  onRestart: () => void
  onChangeSettings: () => void
}

export function Results(props: ResultsProps) {
  const [copied, setCopied] = React.useState(false)
  const summary =
    "Typix result: " +
    props.wpm.toFixed(0) +
    " WPM, " +
    props.accuracy.toFixed(0) +
    "% accuracy."

  const copy = async () => {
    await navigator.clipboard.writeText(summary)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <GaugeIcon /> View results
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Test results</DialogTitle>
          <DialogDescription>
            Session complete. Compare speed and accuracy, then try again.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 py-2 sm:grid-cols-3">
          <Stat primary label="Net WPM" value={props.wpm.toFixed(0)} />
          <Stat
            primary
            label="Accuracy"
            value={props.accuracy.toFixed(0) + "%"}
          />
          <Stat label="Raw WPM" value={props.rawWpm.toFixed(0)} />
          <Stat label="Errors" value={String(props.errors)} danger />
          <Stat label="Characters" value={String(props.total)} />
          <Stat label="Keystrokes" value={String(props.keystrokes)} />
        </div>
        <p className="text-muted-foreground text-xs">
          Net WPM = correct characters ÷ 5 ÷ elapsed minutes. Elapsed:{" "}
          {props.elapsed}s.
        </p>
        <DialogFooter className="mt-2 gap-2 sm:flex-wrap">
          <Button variant="outline" onClick={copy}>
            <ClipboardIcon /> {copied ? "Copied" : "Copy result"}
          </Button>
          <Button variant="outline" onClick={props.onChangeSettings}>
            <SettingsIcon /> Settings
          </Button>
          <Button onClick={props.onRestart}>
            <RotateCcwIcon /> Try again
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Stat({
  label,
  value,
  primary,
  danger,
}: {
  label: string
  value: string
  primary?: boolean
  danger?: boolean
}) {
  return (
    <div className="bg-muted/60 rounded-xl border p-3 text-center sm:p-4">
      <p className="text-muted-foreground text-xs">{label}</p>
      <p
        className={
          primary
            ? "mt-1 text-2xl font-bold sm:text-3xl"
            : danger
              ? "mt-1 text-lg font-semibold text-red-600 sm:text-xl dark:text-red-400"
              : "mt-1 text-lg font-semibold sm:text-xl"
        }
      >
        {value}
      </p>
    </div>
  )
}
