import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import AnimatedSection from "../shared/AnimatedSection";
import PageContainer from "../layout/PageContainer";

/**
 * Call-to-action banner linking to /contact. Reused on Home and elsewhere.
 */
export default function CTABanner({
  title = "Let's build something worth shipping.",
  description = "Have a product in mind, or want to talk architecture and SaaS? I'm open to a small number of engagements.",
  ctaLabel = "Get in touch",
  ctaHref = "/contact",
}) {
  return (
    <section className="py-20 sm:py-28">
      <PageContainer>
        <AnimatedSection className="gradient-border relative overflow-hidden rounded-3xl border border-border bg-slate-50 p-10 text-center shadow-card sm:p-16 dark:bg-slate-900/40">
          <div className="bg-aurora pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/15 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/10 blur-[120px]" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <h2 className="text-h1 text-foreground">
              {title}
            </h2>
            <p className="text-body-lg text-muted-foreground">
              {description}
            </p>
            <Button asChild variant="accent" size="lg">
              <Link href={ctaHref}>
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </AnimatedSection>
      </PageContainer>
    </section>
  );
}
