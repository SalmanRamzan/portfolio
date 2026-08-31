import { Badge } from "../ui/badge";
import { cn } from "../../lib/utils";

/**
 * Status badge: "Live" (success) or "In Development" (warning).
 * Black-box: takes a status string, renders the right variant.
 */
export default function StatusBadge({ status, className }) {
  const isLive = status === "Live";
  return (
    <Badge
      variant={isLive ? "success" : "warning"}
      className={cn("gap-1.5", className)}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          isLive ? "bg-emerald-500" : "bg-amber-500"
        )}
      />
      {status}
    </Badge>
  );
}
