import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "../ui/social-icons";
import { Button } from "../ui/button";
import PageContainer from "../layout/PageContainer";
import TechBadge from "./TechBadge";

export default function StorefrontProjectDetail({ project, nextProject }) {
  const [homeShot, shopShot, productShot, adminShot, categoryShot] = project.screenshots;
  const shopUrl = new URL("shop", project.liveUrl).toString();
  const categoryUrl = new URL(`category/${project.categories[0].toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, project.liveUrl).toString();

  return (
    <article>
      <section className="overflow-hidden border-b border-border">
        <PageContainer className="py-8 sm:py-12 lg:py-16">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/projects" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Projects</Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects/ecommerce-bundle" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Storefront concepts</Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">{project.brand}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:mt-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
            <div className="max-w-xl">
              <h1 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">{project.brand}</h1>
              <p className="mt-3 text-base font-medium text-foreground/80">{project.niche} storefront concept</p>
              <p className="mt-7 text-xl leading-relaxed text-muted-foreground sm:text-2xl">{project.tagline}</p>
              <p className="mt-5 max-w-prose text-sm leading-relaxed text-muted-foreground">A responsive, frontend-only shop built with sample products. Explore the live experience or inspect its source.</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="accent" size="lg">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit storefront <ExternalLink className="h-4 w-4" /></a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><GithubIcon className="h-4 w-4" /> View code</a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={project.adminUrl} target="_blank" rel="noopener noreferrer">Explore admin <ExternalLink className="h-4 w-4" /></a>
                </Button>
              </div>
            </div>

            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={homeShot.src} alt={homeShot.title} fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015] motion-reduce:transition-none" />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm">
                <span className="font-medium text-foreground">Landing page</span>
                <span className="inline-flex items-center gap-1 text-muted-foreground group-hover:text-foreground">Open live site <ExternalLink className="h-3.5 w-3.5" /></span>
              </div>
            </a>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <PageContainer className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">A studio behind the shop</h2>
            <p className="mt-5 max-w-prose leading-relaxed text-muted-foreground">Explore a responsive admin demo for the {project.brand} catalog. Edit sample products, review the order queue, inspect inventory and analytics, and export the local snapshot.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Changes stay in your browser. The admin does not change the published storefront or process real transactions.</p>
            <a href={project.adminUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">Open admin demo <ExternalLink className="h-4 w-4" /></a>
          </div>
          <a href={project.adminUrl} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <div className="relative aspect-[16/10] overflow-hidden"><Image src={adminShot.src} alt={adminShot.title} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015] motion-reduce:transition-none" /></div>
          </a>
        </PageContainer>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">A shop shaped for {project.niche.toLowerCase()}</h2>
              <p className="mt-5 max-w-prose leading-relaxed text-muted-foreground">{project.overview.problem}</p>
              <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">{project.overview.audience}</p>
            </div>
            <div className="self-end border-t border-border pt-5">
              <h3 className="text-sm font-semibold text-foreground">Sample categories</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.categories.map((category) => <li key={category} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/85">{category}</li>)}
              </ul>
              <p className="mt-5 text-sm text-muted-foreground">The demo contains six categories and twelve sample products.</p>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-border bg-card/30 py-16 sm:py-20">
        <PageContainer>
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Explore the shopping flow</h2>
            <p className="mt-3 text-muted-foreground">Browse the catalog, narrow the selection, and inspect a product before adding it to the demo bag.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              { shot: shopShot, href: shopUrl, title: "Browse the catalog", action: "Open shop" },
              { shot: categoryShot, href: categoryUrl, title: "Explore a category", action: "Open category" },
              { shot: productShot, href: project.productUrl, title: "Inspect a product", action: "Open product" },
            ].map((step) => (
              <div key={step.shot.src}>
                <a href={step.href} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={step.shot.src} alt={step.shot.title} fill loading="eager" sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015] motion-reduce:transition-none" />
                  </div>
                </a>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{step.shot.description}</p>
                  </div>
                  <a href={step.href} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{step.action} <ExternalLink className="h-3.5 w-3.5" /></a>
                </div>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What the prototype includes</h2>
              <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature.title} className="border-t border-border py-5">
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Built with</h2>
              <div className="mt-7 flex flex-wrap gap-2">{project.tech.map((tech) => <TechBadge key={tech} label={tech} />)}</div>
              <div className="mt-8 border-t border-border pt-5">
                <h3 className="font-semibold">Demo scope</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Products are sample data. The cart and wishlist stay in your browser; account, contact, and checkout screens are previews. No real orders or payments are processed.</p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="py-10">
        <PageContainer className="flex flex-wrap items-center justify-between gap-4">
          <Button asChild variant="outline"><Link href="/projects/ecommerce-bundle"><ArrowLeft className="h-4 w-4" /> All 12 storefronts</Link></Button>
          {nextProject && <Button asChild variant="outline"><Link href={`/projects/${nextProject.slug}`}>Next: {nextProject.brand} <ArrowRight className="h-4 w-4" /></Link></Button>}
        </PageContainer>
      </section>
    </article>
  );
}
