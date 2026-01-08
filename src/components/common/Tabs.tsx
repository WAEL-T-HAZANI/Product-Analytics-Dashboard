import { ReactNode } from "react";
import { cn } from "../../utils/cn";

interface TabsProps {
  children: ReactNode;
  className?: string;
}

export function Tabs({ children, className }: TabsProps) {
  return (
    <div className={cn("flex gap-1 border-b border-border", className)}>
      {children}
    </div>
  );
}

interface TabProps {
  active?: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function Tab({ active, onClick, children }: TabProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 text-sm font-medium transition-colors border-b-2",
        active
          ? "text-accent border-accent"
          : "text-muted border-transparent hover:text-text"
      )}
      aria-selected={active}
      role="tab"
    >
      {children}
    </button>
  );
}
