import { cn } from "../../lib/utils";

/**
 * Brand logo: blue rounded tile with "SR" monogram.
 * Used in the navbar and footer.
 */
export default function Logo({ className }) {
  return (
    <span
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-bold text-brand-foreground transition-transform duration-200 ease-smooth group-hover:scale-105",
        className
      )}
      aria-hidden="true"
    >
      SR
    </span>
  );
}
