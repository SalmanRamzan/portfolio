import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Card } from "../ui/card";
import StatusBadge from "./StatusBadge";
import TechBadge from "./TechBadge";

/**
 * Project card used on Home (featured) and the Projects grid.
 * Black-box: receives a `project` object, renders it. No external state.
 */
export default function ProjectCard({ project }) {
  const coverShot = project.screenshots?.find((shot) => shot.src);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full focus-visible:outline-none"
    >
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 ease-smooth group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-card-hover group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <div
          className="relative aspect-[16/10] w-full overflow-hidden border-b border-border"
          style={{
            background: `linear-gradient(135deg, ${project.accent}55, ${project.accent}22)`,
          }}
        >
          {coverShot ? (
            <div className="absolute inset-x-[6%] top-[10%] bottom-0 overflow-hidden rounded-t-lg shadow-xl ring-1 ring-black/10">
              <Image
                src={coverShot.src}
                alt={coverShot.title || `${project.name} screenshot`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-300 ease-smooth group-hover:scale-[1.03]"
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
          ) : (
            <div className="absolute inset-0 flex items-center justify-center px-6">
              <span className="text-center text-4xl font-semibold tracking-tight text-foreground/85">
                {project.name}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium tracking-wide text-muted-foreground">
              {project.category} · {project.year}
            </p>
            <StatusBadge status={project.status} />
          </div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-h3">
              {project.name}
            </h3>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
          </div>
          <p className="line-clamp-2 text-body text-muted-foreground">{project.tagline}</p>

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
