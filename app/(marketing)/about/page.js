import Image from "next/image";
import { Download } from "lucide-react";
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
  description: profile.shortBio,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: "About Salman Ramzan",
    description: profile.shortBio,
    url: "/about",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Salman Ramzan portfolio" }],
  },
};

export default function AboutPage() {
  return (
    <>
      <header className="border-b border-border bg-gradient-soft py-16 sm:py-24">
        <PageContainer>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">About {profile.firstName}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.shortBio}
          </p>
        </PageContainer>
      </header>

      {/* Intro + photo */}
      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.7fr)] lg:items-start">
            <AnimatedSection>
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
                 {profile.resumeUrl && (
                   <div className="flex flex-wrap gap-3 pt-1">
                     <Button asChild variant="subtle" size="lg">
                       <a href={profile.resumeUrl} download>
                         <Download className="h-4 w-4" />
                         Download CV
                       </a>
                     </Button>
                   </div>
                 )}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-card">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover"
                />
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
