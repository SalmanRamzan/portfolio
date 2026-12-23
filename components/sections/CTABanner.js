import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import AnimatedSection from "../shared/AnimatedSection";
import PageContainer from "../layout/PageContainer";

/**
 * Call-to-action banner linking to /contact. Reused on Home and elsewhere.
 */
export default function CTABanner({
  title = "Have a project in mind?",
  description = "Tell me what you’re building and where you need help. I take on full-stack development and SaaS architecture reviews.",
  ctaLabel = "Get in touch",
  ctaHref = "/contact",
}) {
  return (
    <section className="py-20 sm:py-28">
      <PageContainer>
        <AnimatedSection className="relative overflow-hidden rounded-3xl border border-brand/20 bg-brand-soft/50 px-6 py-12 text-center sm:p-16">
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
