import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "../../components/sections/Hero";
import CTABanner from "../../components/sections/CTABanner";
import TechMarquee from "../../components/sections/TechMarquee";
import AITools from "../../components/sections/AITools";
import ProjectGrid from "../../components/projects/ProjectGrid";
import SectionHeading from "../../components/shared/SectionHeading";
import PageContainer from "../../components/layout/PageContainer";
import AnimatedSection from "../../components/shared/AnimatedSection";
import { Button } from "../../components/ui/button";
import { projects } from "../../data/projects";
import { profile, timeline } from "../../data/profile";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured).sort((a, b) => Number(b.slug === "nexoas") - Number(a.slug === "nexoas"));
  const moreProjects = projects.filter((project) => !project.featured && !project.archive && !project.collection);
  const storefrontProjects = projects.filter((project) => project.collection === "ecommerce");
  const archiveProjects = projects.filter((project) => project.archive);

  return (
    <>
      <Hero />

      {/* All projects, with the current products leading the page */}
      <section id="work" className="scroll-mt-16 py-12 sm:py-16">
        <PageContainer>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Featured projects"
                title="Selected work"
              />
              <Button asChild variant="ghost" className="shrink-0">
                <Link href="/projects">
                  Browse all projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <ProjectGrid projects={featuredProjects} />
            <div className="flex flex-col gap-5 pt-8 sm:pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">Storefront concepts</h3>
                  <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Twelve independent, frontend-only shops. Each has its own brand, live demo, code, and project page.</p>
                </div>
                <Button asChild variant="ghost" className="shrink-0">
                  <Link href="/projects/ecommerce-bundle">Explore all 12 <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
              <ProjectGrid projects={storefrontProjects.slice(0, 3)} />
            </div>
            <details className="group border-y border-border py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold">
                More projects and earlier work
                <span className="text-2xl text-brand group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <div className="mt-6"><ProjectGrid projects={[...moreProjects, ...archiveProjects]} /></div>
            </details>
          </div>
        </PageContainer>
      </section>

      {/* Tech stack marquee */}
      <section className="border-y border-border bg-gradient-soft py-14">
        <PageContainer>
          <AnimatedSection className="flex flex-col gap-6">
            <h2 className="text-lg font-semibold">Core stack</h2>
            <TechMarquee />
          </AnimatedSection>
        </PageContainer>
      </section>

      {/* About snapshot */}
      <section className="bg-gradient-soft py-20 sm:py-24">
        <PageContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <AnimatedSection className="flex flex-col gap-5">
              <SectionHeading
                eyebrow="About"
                title="A product engineer who ships."
                subtitle={profile.shortBio}
              />
              <p className="max-w-xl text-body-lg text-muted-foreground">I start with the data model, keep the boundaries clear, and carry products through to deployment.</p>
              <div>
                <Button asChild variant="outline">
                  <Link href="/about">
                    More about me
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="flex flex-col gap-4">
              {timeline.slice(0, 3).map((item) => (
                <div
                  key={item.title}
                  className="gradient-border rounded-2xl bg-card p-5"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                    {item.year}
                  </div>
                  <div className="mt-2 text-sm font-medium">{item.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {item.subtitle}
                  </div>
                </div>
              ))}
            </AnimatedSection>
          </div>
        </PageContainer>
      </section>

      <AITools />

      <CTABanner />
    </>
  );
}
