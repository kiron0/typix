"use client"

import * as React from "react"
import { useKeyStore } from "@/store"
import { HistoryIcon, Trash2Icon } from "lucide-react"

import { usePersistStore } from "@/hooks/use-persist-store"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function History({ onDialogOpen }: { onDialogOpen?: () => void }) {
  const store = usePersistStore(useKeyStore, (value) => value)
  const [confirming, setConfirming] = React.useState(false)
  const history = store?.history ?? []
  const best = history.length ? Math.max(...history.map((item) => item.wpm)) : 0

  return (
    <Dialog
      onOpenChange={(open) => {
        setConfirming(false)
        if (open) onDialogOpen?.()
      }}
    >
      <Tooltip>
        <DialogTrigger asChild>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="outline"
              aria-label="Open session history"
            >
              <HistoryIcon />
            </Button>
          </TooltipTrigger>
        </DialogTrigger>
        <TooltipContent>History</TooltipContent>
      </Tooltip>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Session history</DialogTitle>
          <DialogDescription>
            Saved only on this device. Personal best: {best.toFixed(0)} WPM.
          </DialogDescription>
        </DialogHeader>
        {history.length === 0 ? (
          <div className="text-muted-foreground rounded-xl border border-dashed p-8 text-center text-sm">
            Finish a test to see results here.
          </div>
        ) : (
          <div className="max-h-80 overflow-auto rounded-xl border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted sticky top-0">
                <tr>
                  <th className="p-3">Date</th>
                  <th className="p-3">Mode</th>
                  <th className="p-3">WPM</th>
                  <th className="p-3">Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-3">
                      {new Date(item.createdAt).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                    <td className="p-3 capitalize">{item.mode}</td>
                    <td className="p-3 font-semibold">{item.wpm.toFixed(0)}</td>
                    <td className="p-3">{item.accuracy.toFixed(0)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {history.length > 0 && (
          <div className="flex justify-end">
            {confirming ? (
              <div className="flex items-center gap-2">
                <span className="text-sm">Delete all history?</span>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    store?.clearHistory()
                    setConfirming(false)
                  }}
                >
                  Delete
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setConfirming(false)}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setConfirming(true)}
              >
                <Trash2Icon /> Clear history
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
