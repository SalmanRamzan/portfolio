import { cn } from "../../lib/utils";
import AnimatedSection from "./AnimatedSection";

/**
 * Reusable section heading with an eyebrow label, title, and optional subtitle.
 * Used across Home, Projects, About, Contact.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}) {
  return (
    <AnimatedSection
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-[.14em] text-brand"><span className="h-px w-7 bg-current" />{eyebrow}</span>}
      <h2 className="text-h1 text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-body-lg text-muted-foreground",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  );
}
