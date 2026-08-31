import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import Hero from "../../../components/sections/Hero";
import PageContainer from "../../../components/layout/PageContainer";
import SectionHeading from "../../../components/shared/SectionHeading";
import AnimatedSection from "../../../components/shared/AnimatedSection";
import Timeline from "../../../components/about/Timeline";
import SkillCategory from "../../../components/about/SkillCategory";
import CTABanner from "../../../components/sections/CTABanner";
import { Button } from "../../../components/ui/button";
import { profile, skillCategories, beyondCode } from "../../../data/profile";

export const metadata = {
  title: "About",
  description: profile.bio,
};

export default function AboutPage() {
  return (
    <>
      <Hero
        variant="about"
        tagline={`About ${profile.firstName}`}
        role={profile.role}
        ctaPrimary={{ label: "View projects", href: "/projects" }}
        ctaSecondary={{ label: "Get in touch", href: "/contact" }}
      />

      {/* Intro + photo */}
      <section className="py-16 sm:py-20">
        <PageContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <AnimatedSection className="order-2 lg:order-1">
              <div className="flex flex-col gap-5">
                 <SectionHeading eyebrow="Who I am" title="Engineer, founder, teacher" />
                 <p className="whitespace-pre-line text-muted-foreground">{profile.bio}</p>
                 <p className="text-muted-foreground">
                   Based in {profile.location}. {profile.availabilityNote}
                 </p>
                 <p className="rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed text-foreground/90">
                   I lean heavily on <span className="font-semibold text-foreground">AI workflows</span> and{" "}
                   <span className="font-semibold text-foreground">agentic coding</span> — using AI as a
                   first-class part of my process to move from idea to shipped,
                   well-architected product faster without cutting corners on
                   quality or consistency.
                 </p>
                 <div className="flex flex-wrap gap-3 pt-1">
                   <Button asChild variant="subtle" size="lg">
                     <a href={profile.resumeUrl} download>
                       <Download className="h-4 w-4" />
                       Download CV
                     </a>
                   </Button>
                 </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="order-1 lg:order-2">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-card">
                <div className="bg-grid absolute inset-0 opacity-30" />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(60% 60% at 50% 30%, rgba(99,102,241,0.25), transparent 70%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                  {profile.name}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </PageContainer>
      </section>

      {/* Timeline */}
      <section className="border-y border-border bg-card/30 py-16 sm:py-20">
        <PageContainer>
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Journey"
              title="How I got here"
              subtitle="From computer engineering and education into building SaaS products."
            />
            <Timeline />
          </div>
        </PageContainer>
      </section>

      {/* Skills */}
      <section className="py-16 sm:py-20">
        <PageContainer>
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Toolkit"
              title="What I work with"
              subtitle="A practical stack for shipping reliable, good-looking products."
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {skillCategories.map((cat) => (
                <SkillCategory key={cat.title} title={cat.title} skills={cat.skills} />
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Beyond code */}
      <section className="border-t border-border bg-card/30 py-16 sm:py-20">
        <PageContainer>
          <div className="flex flex-col gap-8">
            <SectionHeading eyebrow="Beyond code" title="What I do when I'm not shipping" />
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {beyondCode.map((item, i) => (
                <AnimatedSection key={item} delay={i * 0.06}>
                  <li className="flex h-full items-center rounded-2xl border border-border bg-background p-5 text-sm text-foreground/90">
                    {item}
                  </li>
                </AnimatedSection>
              ))}
            </ul>
          </div>
        </PageContainer>
      </section>

      <CTABanner />
    </>
  );
}
