import Image from "next/image";
import PageContainer from "../layout/PageContainer";

export default function ProjectGallery({ screenshots, projectName }) {
  if (!screenshots?.length) return null;

  return (
    <section className="border-b border-border bg-card/30 py-12 sm:py-16" aria-labelledby="project-gallery-title">
      <PageContainer>
        <div className="mb-7 flex flex-col gap-2">
          <h2 id="project-gallery-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Inside {projectName}
          </h2>
          <p className="text-sm text-muted-foreground">
            Current screens from the live project. Open an image to see the full capture.
          </p>
        </div>
        <div className={screenshots.length > 1 ? "grid grid-cols-1 gap-6 lg:grid-cols-2" : "max-w-5xl"}>
          {screenshots.map((shot) => (
            <figure key={shot.src} className="overflow-hidden rounded-2xl border border-border bg-card">
              <a
                href={shot.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${shot.title} full size`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-white">
                  <Image
                    src={shot.src}
                    alt={shot.title}
                    fill
                    sizes={screenshots.length > 1 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 960px"}
                    className="object-contain object-top transition-transform duration-300 ease-smooth group-hover:scale-[1.02]"
                  />
                </div>
              </a>
              <figcaption className="space-y-1 border-t border-border px-5 py-4">
                <h3 className="font-semibold">{shot.title}</h3>
                {shot.description && <p className="text-sm text-muted-foreground">{shot.description}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
