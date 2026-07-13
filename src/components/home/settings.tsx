"use client"

import * as React from "react"
import { useKeyStore, type PracticeMode, type PracticeSettings } from "@/store"
import { SettingsIcon } from "lucide-react"

import { usePersistStore } from "@/hooks/use-persist-store"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const modes: { value: PracticeMode; label: string }[] = [
  { value: "words", label: "Common words" },
  { value: "punctuation", label: "Punctuation" },
  { value: "numbers", label: "Words + numbers" },
  { value: "quotes", label: "Quotes" },
  { value: "difficult", label: "Difficult words" },
  { value: "custom", label: "Custom text" },
]

export function Settings({
  onApply,
  onDialogOpen,
}: {
  onApply: (duration: number) => void
  onDialogOpen?: () => void
}) {
  const [open, setOpen] = React.useState(false)
  const store = usePersistStore(useKeyStore, (value) => value)
  const [draft, setDraft] = React.useState<PracticeSettings>({
    duration: 30,
    wordCount: 30,
    mode: "words",
    customText: "",
    liveStats: false,
    sound: false,
  })

  const syncDraft = React.useCallback(() => {
    if (!store) return
    setDraft({
      duration: store.duration,
      wordCount: store.wordCount,
      mode: store.mode,
      customText: store.customText,
      liveStats: store.liveStats,
      sound: store.sound,
    })
  }, [store])

  const handleOpen = (next: boolean) => {
    if (next) {
      syncDraft()
      onDialogOpen?.()
    }
    setOpen(next)
  }

  const apply = () => {
    store?.setSettings(draft)
    setOpen(false)
    onApply(draft.duration)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <Tooltip>
        <DialogTrigger asChild>
          <TooltipTrigger asChild>
            <Button
              id="settings-trigger"
              size="icon"
              variant="outline"
              aria-label="Open test settings"
            >
              <SettingsIcon />
            </Button>
          </TooltipTrigger>
        </DialogTrigger>
        <TooltipContent>Settings</TooltipContent>
      </Tooltip>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Test settings</DialogTitle>
          <DialogDescription>
            Applying changes starts a fresh test.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 py-2 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <Select
              value={String(draft.duration)}
              onValueChange={(value) =>
                setDraft({ ...draft, duration: Number(value) })
              }
            >
              <SelectTrigger id="duration" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {[15, 30, 60, 120, 300].map((value) => (
                  <SelectItem key={value} value={String(value)}>
                    {value < 60 ? value + " seconds" : value / 60 + " minutes"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="word-count">Word count</Label>
            <Select
              value={String(draft.wordCount)}
              onValueChange={(value) =>
                setDraft({ ...draft, wordCount: Number(value) })
              }
            >
              <SelectTrigger id="word-count" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {[10, 20, 30, 50, 100].map((value) => (
                  <SelectItem key={value} value={String(value)}>
                    {value} words
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="mode">Practice mode</Label>
            <Select
              value={draft.mode}
              onValueChange={(value) =>
                setDraft({ ...draft, mode: value as PracticeMode })
              }
            >
              <SelectTrigger id="mode" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {modes.map((mode) => (
                  <SelectItem key={mode.value} value={mode.value}>
                    {mode.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {draft.mode === "custom" && (
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="custom-text">Custom text</Label>
              <textarea
                id="custom-text"
                className="border-input bg-background focus:ring-ring min-h-28 w-full resize-y rounded-md border p-3 text-sm outline-none focus:ring-2"
                value={draft.customText}
                placeholder="Paste or write text to practice..."
                onChange={(event) =>
                  setDraft({ ...draft, customText: event.target.value })
                }
              />
            </div>
          )}
          <div className="flex items-center gap-3">
            <Checkbox
              id="live-stats"
              checked={draft.liveStats}
              onCheckedChange={(checked) =>
                setDraft({ ...draft, liveStats: checked === true })
              }
            />
            <Label htmlFor="live-stats" className="cursor-pointer font-normal">
              Show live stats
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox
              id="sound"
              checked={draft.sound}
              onCheckedChange={(checked) =>
                setDraft({ ...draft, sound: checked === true })
              }
            />
            <Label htmlFor="sound" className="cursor-pointer font-normal">
              Final 10-second ticks
            </Label>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={apply}
            disabled={draft.mode === "custom" && !draft.customText.trim()}
          >
            Apply & restart
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
