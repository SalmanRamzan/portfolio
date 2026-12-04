import { Mail, MapPin } from "lucide-react";
import { GithubIcon, WhatsappIcon } from "../../../components/ui/social-icons";
import PageContainer from "../../../components/layout/PageContainer";
import SectionHeading from "../../../components/shared/SectionHeading";
import AnimatedSection from "../../../components/shared/AnimatedSection";
import ContactForm from "../../../components/contact/ContactForm";
import { profile } from "../../../data/profile";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch about products, architecture, or advisory work.",
};

const directLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "WhatsApp", value: profile.whatsapp, href: `https://wa.me/${profile.whatsapp.slice(1)}`, icon: WhatsappIcon },
  { label: "GitHub", value: "github.com/SalmanRamzan", href: profile.github, icon: GithubIcon },
  { label: "Location", value: profile.location, href: null, icon: MapPin },
];

export default function ContactPage() {
  return (
    <>
      <header className="border-b border-border bg-gradient-soft py-16 sm:py-24">
        <PageContainer>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Contact</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tell me what you are building or where you need a hand.
          </p>
        </PageContainer>
      </header>

      <section className="py-12 sm:py-16">
        <PageContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
            {/* Left: intro + direct links */}
            <AnimatedSection className="order-2 flex flex-col gap-8 lg:order-1">
              <SectionHeading
                eyebrow="Let's talk"
                title="Tell me about your project"
                subtitle={profile.availabilityNote}
              />

              <div className="flex flex-col gap-3">
                {directLinks.map((link) => {
                  const Icon = link.icon;
                  const content = (
                    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors group-hover:border-accent/45 group-hover:bg-accent/5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex min-w-0 flex-col">
                        <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                          {link.label}
                        </span>
                        <span className="break-all text-sm font-medium">{link.value}</span>
                      </div>
                    </div>
                  );
                  return link.href ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="group rounded-2xl transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
            <AnimatedSection delay={0.1} className="order-1 lg:order-2">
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
