import * as React from "react"
import { useKeyStore } from "@/store"
import { settings } from "@/utils"
import { SettingsIcon } from "lucide-react"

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
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function Settings() {
  const [open, setOpen] = React.useState(false)

  const store = usePersistStore(useKeyStore, (state) => state)

  const handleSelectChange = (
    type: "duration" | "wordCount",
    value: string
  ) => {
    if (type === "duration") {
      store?.setDuration(parseInt(value))
    } else {
      store?.setWordCount(parseInt(value))
    }
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="icon" variant="outline">
          <SettingsIcon className="animate-spin" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            You can customize your typing experience here. 🛠️
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-5">
          {settings.map((setting, i) => (
            <div key={i} className="flex w-full flex-col gap-2">
              <Label>{setting.label}</Label>
              <Select
                defaultValue={
                  setting.label === "Duration"
                    ? store?.duration.toString()
                    : store?.wordCount.toString()
                }
                onValueChange={(value) =>
                  handleSelectChange(
                    setting.label.split(" ").join("").toLowerCase() as
                      | "duration"
                      | "wordCount",
                    value
                  )
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={`Select a ${setting.label.toLowerCase()}`}
                  />
                </SelectTrigger>
                <SelectContent>
                  {setting.options.map((option, j) => (
                    <SelectItem key={j} value={option.value.toString()}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
