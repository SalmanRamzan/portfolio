"use client";

import { techLogos } from "../ui/tech-logos";

/**
 * Rotating logo marquee for the "Tools I reach for" section.
 * Duplicates the list for a seamless infinite scroll.
 * Logos are transparent SVGs from Simple Icons CDN; monochrome-black
 * logos are inverted in dark mode via the `darkInvert` flag.
 */
export default function TechMarquee() {
  const items = [...techLogos, ...techLogos];

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-4">
        {items.map((tech, i) => (
          <div
            key={`${tech.name}-${i}`}
            className="flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 shadow-card"
            title={tech.name}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {tech.logo ? (
              <img
                src={tech.logo}
                alt={`${tech.name} logo`}
                width={28}
                height={28}
                loading="lazy"
                className={`h-7 w-7 ${tech.darkInvert ? "dark:invert" : ""}`}
              />
            ) : (
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold text-white"
                style={{ backgroundColor: tech.color || "var(--brand)" }}
                aria-hidden="true"
              >
                {tech.name.charAt(0)}
              </span>
            )}
            <span className="text-sm font-medium text-foreground/80">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}