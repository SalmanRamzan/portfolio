import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../../../components/ui/social-icons";
import Hero from "../../../components/sections/Hero";
import PageContainer from "../../../components/layout/PageContainer";
import SectionHeading from "../../../components/shared/SectionHeading";
import AnimatedSection from "../../../components/shared/AnimatedSection";
import ContactForm from "../../../components/contact/ContactForm";
import { profile } from "../../../data/profile";
import { site } from "../../../data/site";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch about products, architecture, or advisory work.",
};

const directLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "GitHub", value: "github.com/yourname", href: profile.github, icon: GithubIcon },
  { label: "LinkedIn", value: "linkedin.com/in/yourname", href: profile.linkedin, icon: LinkedinIcon },
  { label: "Location", value: profile.location, href: null, icon: MapPin },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        variant="about"
        tagline="Contact"
        role={profile.available ? "Available for work" : "Currently unavailable"}
        ctaPrimary={{ label: "View projects", href: "/projects" }}
        ctaSecondary={{ label: "About me", href: "/about" }}
      />

      <section className="py-16 sm:py-20">
        <PageContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
            {/* Left: intro + direct links */}
            <AnimatedSection className="flex flex-col gap-8">
              <SectionHeading
                eyebrow="Let's talk"
                title="Tell me about your project"
                subtitle={profile.availabilityNote}
              />

              <div className="flex flex-col gap-3">
                {directLinks.map((link) => {
                  const Icon = link.icon;
                  const content = (
                    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex flex-col">
                        <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                          {link.label}
                        </span>
                        <span className="text-sm font-medium">{link.value}</span>
                      </div>
                    </div>
                  );
                  return link.href ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-transform hover:-translate-y-0.5"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={link.label}>{content}</div>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Right: form */}
            <AnimatedSection delay={0.1}>
              <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                <ContactForm />
              </div>
            </AnimatedSection>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
