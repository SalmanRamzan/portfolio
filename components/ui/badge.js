import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight transition-colors duration-200 [&_svg]:size-3 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-border bg-muted/70 text-foreground",
        accent: "border-transparent bg-brand-soft text-brand-soft-foreground",
        outline: "border-border bg-transparent text-muted-foreground",
        success:
          "border-transparent bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
        warning:
          "border-transparent bg-amber-500/12 text-amber-600 dark:text-amber-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
