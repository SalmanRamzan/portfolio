import { Check } from "lucide-react";
import { Card } from "../ui/card";
import AnimatedSection from "../shared/AnimatedSection";

/**
 * Grid of key feature cards. Used on the project detail page.
 * Black-box: receives an array of { title, description }.
 */
export default function FeatureGrid({ features }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {features.map((feature, i) => (
        <AnimatedSection key={feature.title} delay={i * 0.06}>
          <Card className="h-full p-6 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-card">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand">
                <Check className="h-4 w-4" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-h3">
                  {feature.title}
                </h3>
                <p className="text-body text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          </Card>
        </AnimatedSection>
      ))}
    </div>
  );
}
