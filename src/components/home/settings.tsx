import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import usePersistStore from "@/hooks/use-persist-store";
import useKeyStore from "@/store";
import { SettingsIcon } from "lucide-react";
import { useState } from "react";

const settings = [
  {
    label: "Duration",
    options: [
      {
        label: "30 seconds",
        value: 30,
      },
      {
        label: "1 minute",
        value: 60,
      },
      {
        label: "2 minutes",
        value: 120,
      },
      {
        label: "3 minutes",
        value: 180,
      },
      {
        label: "5 minutes",
        value: 300,
      },
      {
        label: "10 minutes",
        value: 600,
      },
    ],
  },
  {
    label: "Word Count",
    options: [
      {
        label: "10 words",
        value: 10,
      },
      {
        label: "20 words",
        value: 20,
      },
      {
        label: "30 words",
        value: 30,
      },
      {
        label: "40 words",
        value: 40,
      },
      {
        label: "50 words",
        value: 50,
      },
      {
        label: "100 words",
        value: 100,
      },
    ],
  },
];

interface SettingsProps {
  timeLeft: number;
  wordCount: number;
}

export default function Settings({ timeLeft, wordCount }: SettingsProps) {
  const [open, setOpen] = useState(false);

  const store = usePersistStore(useKeyStore, (state) => state);

  const handleSelectChange = (
    type: "duration" | "wordCount",
    value: string,
  ) => {
    if (type === "duration") {
      store?.setDuration(parseInt(value));
    } else {
      store?.setWordCount(parseInt(value));
    }
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="icon" variant="outline">
          <SettingsIcon className="animate-spin" />
        </Button>
      </DialogTrigger>
      <DialogContent>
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
                    ? timeLeft.toString()
                    : wordCount.toString()
                }
                onValueChange={(value) =>
                  handleSelectChange(
                    setting.label.split(" ").join("").toLowerCase() as
                      | "duration"
                      | "wordCount",
                    value,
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
  );
}
