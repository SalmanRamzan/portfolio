import { techStack } from "../../data/site";

export default function TechMarquee() {
  return (
    <div className="flex flex-wrap gap-2.5" aria-label="Core technologies">
      {techStack.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/85"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}
