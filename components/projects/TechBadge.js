import { cn } from "../../lib/utils";

/**
 * Small tech badge used in project cards, detail pages, and the tech strip.
 * Black-box: takes a label, renders a pill.
 */
export default function TechBadge({ label, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground/80",
        className
      )}
    >
      {label}
    </span>
  );
}
