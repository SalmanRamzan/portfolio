"use client";

import { cn } from "../../lib/utils";

/**
 * Optional filter tabs for the Projects page.
 * Black-box: receives `categories`, `active`, and `onChange` callback.
 */
export default function ProjectFilterTabs({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              isActive
                ? "border-transparent bg-foreground text-background shadow-sm"
                : "border-border bg-transparent text-muted-foreground hover:border-foreground/20 hover:text-foreground"
            )}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
