import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "../ui/card";
import StatusBadge from "./StatusBadge";
import TechBadge from "./TechBadge";

/**
 * Project card used on Home (featured) and the Projects grid.
 * Black-box: receives a `project` object, renders it. No external state.
 */
export default function ProjectCard({ project, index = 0 }) {
  // Prefer the first layer screenshot (Nexoas), then a flat screenshots array, then the logo.
  const coverShot =
    project.layers?.find((l) => l.screenshots?.length)?.screenshots?.[0] ||
    project.screenshots?.find((s) => s.src) ||
    null;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full focus-visible:outline-none"
    >
      <Card className="gradient-border flex h-full flex-col overflow-hidden transition-all duration-300 ease-smooth group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-card-hover group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <div
          className="relative h-40 w-full overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${project.accent}33, ${project.accent}11)`,
          }}
        >
          <div className="absolute left-4 top-4 z-10">
            <StatusBadge status={project.status} />
          </div>
          {coverShot ? (
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverShot.src}
                alt={coverShot.title || `${project.name} screenshot`}
                className="h-full w-full object-cover object-top transition-transform duration-300 ease-smooth group-hover:scale-105"
              />
            </div>
          ) : project.logo ? (
            <div className="absolute inset-0 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.logo}
                alt={`${project.name} logo`}
                className="h-16 w-auto max-w-[70%] object-contain drop-shadow-sm"
              />
            </div>
          ) : null}
          <span className="absolute bottom-4 right-4 z-10 text-5xl font-bold text-foreground/8">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-h3">
              {project.name}
            </h3>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
          </div>
          <p className="text-body text-muted-foreground">{project.tagline}</p>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
            {project.tech.slice(0, 4).map((t) => (
              <TechBadge key={t} label={t} />
            ))}
            {project.tech.length > 4 && (
              <TechBadge label={`+${project.tech.length - 4}`} />
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
