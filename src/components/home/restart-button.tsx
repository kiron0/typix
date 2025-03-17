import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useRef } from "react";

const RestartButton = ({
  onRestart: handleRestart,
  className = "",
}: {
  onRestart: () => void;
  className?: string;
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    buttonRef.current?.blur();
    handleRestart();
  };

  return (
    <div className={className}>
      <Button
        size="icon"
        variant="outline"
        tabIndex={-1}
        ref={buttonRef}
        onClick={handleClick}
        className="group"
      >
        <RefreshCw className="duration-300 group-hover:rotate-60" />
      </Button>
    </div>
  );
};

export default RestartButton;
