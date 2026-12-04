import { cn } from "../../lib/utils";
import AnimatedSection from "./AnimatedSection";

/**
 * Reusable section heading with an eyebrow label, title, and optional subtitle.
 * Used across Home, Projects, About, Contact.
 */
export default function SectionHeading({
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
