import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../../../components/ui/social-icons";
import PageContainer from "../../../components/layout/PageContainer";
import SectionHeading from "../../../components/shared/SectionHeading";
import { profile } from "../../../data/profile";

export const metadata = {
  title: "Contact",
  description: "Reach Salman Ramzan directly by email or WhatsApp.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: "Contact Salman Ramzan",
    description: "Reach Salman Ramzan directly by email or WhatsApp.",
    url: "/contact",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Salman Ramzan portfolio" }],
  },
};

const contactMethods = [
  {
    label: "Email me",
    value: profile.email,
    description: "Best for project briefs and detailed questions.",
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "Message on WhatsApp",
    value: profile.whatsapp,
    description: "Best for a quick introduction or follow-up.",
    href: `https://wa.me/${profile.whatsapp.slice(1)}`,
    icon: WhatsappIcon,
  },
];

export default function ContactPage() {
  return (
    <>
      <header className="border-b border-border bg-gradient-soft py-16 sm:py-24">
        <PageContainer>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Contact</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Have a project in mind? Reach me directly by email or WhatsApp.
          </p>
        </PageContainer>
      </header>

      <section className="py-14 sm:py-20">
        <PageContainer>
          <div className="mx-auto max-w-4xl">
            <SectionHeading title="Let's talk" subtitle={profile.availabilityNote} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={method.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className="group flex min-h-56 flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/45 hover:bg-brand-soft/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-8"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand-soft-foreground">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="mt-7 flex items-center justify-between gap-3 text-xl font-semibold">
                      {method.label}
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                    </span>
                    <span className="mt-2 text-sm text-muted-foreground">{method.description}</span>
                    <span className="mt-auto break-all pt-6 text-sm font-medium text-brand">{method.value}</span>
                  </a>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{profile.location}</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <GithubIcon className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <LinkedinIcon className="h-4 w-4" /> LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
