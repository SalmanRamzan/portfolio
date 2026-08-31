import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "../../../../components/ui/social-icons";
import { getProject, getProjectNeighbors, projects } from "../../../../data/projects";
import PageContainer from "../../../../components/layout/PageContainer";
import AnimatedSection from "../../../../components/shared/AnimatedSection";
import SectionHeading from "../../../../components/shared/SectionHeading";
import StatusBadge from "../../../../components/projects/StatusBadge";
import TechBadge from "../../../../components/projects/TechBadge";
import FeatureGrid from "../../../../components/projects/FeatureGrid";
import { Button } from "../../../../components/ui/button";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.tagline,
    icons: project.favicon ? { icon: project.favicon } : undefined,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getProjectNeighbors(slug);

  return (
    <article>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-30"
          style={{
            background: `radial-gradient(60% 60% at 50% 0%, ${project.accent}33, transparent 70%)`,
          }}
        />
        <PageContainer className="py-16 sm:py-20">
          <AnimatedSection className="flex flex-col gap-6">
            <Link
              href="/projects"
              className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
              <span className="text-sm text-muted-foreground">
                {project.category} · {project.year} · {project.role}
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl text-gradient">
              {project.nameLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.nameLogo}
                  alt={project.name}
                  className="h-14 w-auto max-w-[260px] object-contain sm:h-16 lg:h-20"
                />
              ) : (
                project.name
              )}
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              {project.tagline}
            </p>

            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button asChild variant="accent" size="lg">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Live site
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button asChild variant="outline" size="lg">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <GithubIcon className="h-4 w-4" />
                    Code
                  </a>
                </Button>
              )}
            </div>
          </AnimatedSection>
        </PageContainer>
      </section>

      {/* Overview */}
      <section className="py-16 sm:py-20">
        <PageContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr]">
            <AnimatedSection className="flex flex-col gap-6">
              <SectionHeading eyebrow="Overview" title="Why this exists" />
              <p className="text-muted-foreground">{project.overview.problem}</p>
              <p className="text-muted-foreground">{project.overview.audience}</p>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <TechBadge key={t} label={t} />
                ))}
              </div>
            </AnimatedSection>
          </div>
        </PageContainer>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-card/30 py-16 sm:py-20">
        <PageContainer>
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Features"
              title="What it does"
              subtitle="The capabilities that make the product worth using."
            />
            <FeatureGrid features={project.features} />
          </div>
        </PageContainer>
      </section>

      {/* Architecture */}
      <section className="py-16 sm:py-20">
        <PageContainer>
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Architecture"
              title={project.architecture.title}
              subtitle={project.architecture.description}
            />
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.architecture.points.map((point, i) => (
                <AnimatedSection key={point} delay={i * 0.05}>
                  <li className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-5">
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
                      style={{ background: `${project.accent}22`, color: project.accent }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm text-foreground/90">{point}</span>
                  </li>
                </AnimatedSection>
              ))}
            </ul>
          </div>
        </PageContainer>
      </section>

      {/* Challenges */}
      <section className="border-t border-border bg-card/30 py-16 sm:py-20">
        <PageContainer>
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Challenges"
              title="Hard parts & how I solved them"
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {project.challenges.map((c, i) => (
                <AnimatedSection key={c.title} delay={i * 0.06}>
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-background p-6">
                    <h3 className="font-semibold tracking-tight">{c.title}</h3>
                    <p className="text-sm text-muted-foreground">{c.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Screenshots — grouped by layer when available, flat otherwise */}
      {project.layers?.length > 0 ? (
        <section className="py-16 sm:py-20">
          <PageContainer>
            <div className="flex flex-col gap-14">
              <SectionHeading
                eyebrow="Screenshots"
                title="See it in action"
                subtitle="Screens from each layer of the product."
              />
              {project.layers.map((layer) => (
                <div key={layer.key} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-h3">{layer.name}</h3>
                    {layer.description && (
                      <p className="text-sm text-muted-foreground">{layer.description}</p>
                    )}
                  </div>
                  {layer.screenshots?.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {layer.screenshots.map((shot, i) => (
                        <AnimatedSection key={shot.src || shot.title} delay={(i % 3) * 0.06}>
                          <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
                              {shot.src ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={shot.src}
                                  alt={shot.title}
                                  loading="lazy"
                                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-smooth group-hover:scale-[1.03]"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                                  Screenshot coming soon
                                </div>
                              )}
                            </div>
                            <figcaption className="flex flex-col gap-1 p-4">
                              <span className="text-sm font-semibold tracking-tight">
                                {shot.title}
                              </span>
                              {shot.description && (
                                <span className="text-xs text-muted-foreground">
                                  {shot.description}
                                </span>
                              )}
                            </figcaption>
                          </figure>
                        </AnimatedSection>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 p-10 text-sm text-muted-foreground">
                      Screenshots coming soon
                    </div>
                  )}
                </div>
              ))}
            </div>
          </PageContainer>
        </section>
      ) : project.screenshots?.length > 0 ? (
        <section className="py-16 sm:py-20">
          <PageContainer>
            <div className="flex flex-col gap-10">
              <SectionHeading
                eyebrow="Screenshots"
                title="See it in action"
                subtitle="Screens from the live product."
              />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {project.screenshots.map((shot, i) => (
                  <AnimatedSection key={shot.src || shot.title} delay={(i % 3) * 0.06}>
                    <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
                        {shot.src ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={shot.src}
                            alt={shot.title}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-300 ease-smooth group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                            Screenshot coming soon
                          </div>
                        )}
                      </div>
                      <figcaption className="flex flex-col gap-1 p-4">
                        <span className="text-sm font-semibold tracking-tight">
                          {shot.title}
                        </span>
                        {shot.description && (
                          <span className="text-xs text-muted-foreground">
                            {shot.description}
                          </span>
                        )}
                      </figcaption>
                    </figure>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </PageContainer>
        </section>
      ) : null}

      {/* Prev / Next */}
      <section className="border-t border-border py-10">
        <PageContainer>
          <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row">
            {prev ? (
              <Button asChild variant="outline">
                <Link href={`/projects/${prev.slug}`}>
                  <ArrowLeft className="h-4 w-4" />
                  {prev.name}
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {next ? (
              <Button asChild variant="outline">
                <Link href={`/projects/${next.slug}`}>
                  {next.name}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <span />
            )}
          </div>
        </PageContainer>
      </section>
    </article>
  );
}
