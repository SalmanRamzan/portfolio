import { timeline } from "../../data/profile";
import AnimatedSection from "../shared/AnimatedSection";

/**
 * Vertical journey timeline. Data-driven from /data/profile.js.
 */
export default function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-[19px] top-2 h-full w-px bg-border sm:left-1/2" />
      <div className="flex flex-col gap-10">
        {timeline.map((item, i) => {
          const isLeft = i % 2 === 0;
          return (
            <AnimatedSection
              key={`${item.year}-${item.title}`}
              className="relative flex flex-col gap-4 sm:flex-row"
            >
              <div
                className={`flex sm:w-1/2 ${
                  isLeft
                    ? "sm:justify-end sm:pr-10"
                    : "sm:order-2 sm:justify-start sm:pl-10"
                }`}
              >
                <div className="rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-card-hover">
                  <span className="text-overline text-brand">
                    {item.year}
                  </span>
                  <h3 className="mt-1 text-h3">
                    {item.title}
                  </h3>
                  <p className="text-body font-medium text-foreground/80">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 text-body text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>

              <span className="absolute left-0 top-2 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background shadow-sm sm:left-1/2 sm:-translate-x-1/2">
                <span className="h-3 w-3 rounded-full bg-brand" />
              </span>

              <div className="hidden sm:block sm:w-1/2" />
            </AnimatedSection>
          );
        })}
      </div>
    </div>
  );
}
