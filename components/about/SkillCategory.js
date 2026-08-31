import TechBadge from "../projects/TechBadge";
import AnimatedSection from "../shared/AnimatedSection";
import { Card } from "../ui/card";

/**
 * A single skill category block. Used on the About page.
 * Black-box: receives { title, skills }.
 */
export default function SkillCategory({ title, skills }) {
  return (
    <AnimatedSection>
      <Card className="h-full p-6 transition-all duration-300 ease-smooth hover:border-brand/40 hover:shadow-card">
        <h3 className="text-overline text-muted-foreground">
          {title}
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <TechBadge key={skill} label={skill} />
          ))}
        </div>
      </Card>
    </AnimatedSection>
  );
}
