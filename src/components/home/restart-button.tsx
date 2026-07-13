import { RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function RestartButton({ onRestart }: { onRestart: () => void }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          onClick={() => onRestart()}
          aria-label="Restart test"
        >
          <RefreshCw />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Restart test</TooltipContent>
    </Tooltip>
  )
}
