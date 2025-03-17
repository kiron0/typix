import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Bolt } from "lucide-react";

export default function Settings() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="outline">
          <Bolt />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            You can customize your typing experience here. 🛠️
          </DialogDescription>
        </DialogHeader>
        <div>
          <h2 className="text-foreground font-semibold">Coming soon! 🚧</h2>
        </div>
      </DialogContent>
    </Dialog>
  );
}
