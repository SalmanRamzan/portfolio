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
import ProjectGallery from "../../../../components/projects/ProjectGallery";
import StorefrontProjectDetail from "../../../../components/projects/StorefrontProjectDetail";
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
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} | Salman Ramzan`,
      description: project.tagline,
      url: `/projects/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Salman Ramzan`,
      description: project.tagline,
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getProjectNeighbors(slug);

  if (project.collection === "ecommerce") {
    return <StorefrontProjectDetail project={project} nextProject={next?.collection === "ecommerce" ? next : null} />;
  }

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

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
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
                    {project.githubPrivate ? "GitHub (private)" : "Code"}
                  </a>
                </Button>
              )}
            </div>
          </AnimatedSection>
        </PageContainer>
      </section>

      <ProjectGallery screenshots={project.screenshots} projectName={project.name} />

      {project.storefronts && (
        <section className="border-b border-border py-16 sm:py-20">
          <PageContainer>
            <SectionHeading eyebrow="Ecommerce Bundle" title="Explore all 12 storefronts" subtitle="Independent frontend demos with sample products and checkout flows." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.storefronts.map((storefront) => (
                <div key={storefront.slug} className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6">
                  <div>
                    <p className="text-xs text-muted-foreground">Storefront concept</p>
                    <h3 className="mt-2 text-lg font-semibold">{storefront.name}</h3>
                    <Link href={`/projects/${storefront.projectSlug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-brand">Project details <ArrowRight className="h-3.5 w-3.5" /></Link>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    {storefront.liveUrl && <a href={storefront.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-brand hover:underline">Live site <ExternalLink className="h-3.5 w-3.5" /></a>}
                    <a href={storefront.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline">GitHub <GithubIcon className="h-3.5 w-3.5" /></a>
                  </div>
                </div>
              ))}
            </div>
          </PageContainer>
        </section>
      )}

      {project.caseStudy && (
        <section className="border-b border-border py-16 sm:py-20">
          <PageContainer>
            <h2 className="text-h1">Nexoas: from problem to product</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {project.caseStudy.map((part) => (
                <div key={part.title} className="border-t border-border pt-5">
                  <h3 className="text-lg font-semibold">{part.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{part.body}</p>
                </div>
              ))}
            </div>
          </PageContainer>
        </section>
      )}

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
