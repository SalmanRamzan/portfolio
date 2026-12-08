import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../ui/social-icons";
import { site } from "../../data/site";
import { profile } from "../../data/profile";
import PageContainer from "./PageContainer";
import Logo from "./Logo";

const socialIcons = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Email: Mail,
  WhatsApp: WhatsappIcon,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/30">
      <PageContainer className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Logo />
              <span className="text-sm font-semibold tracking-tight">
                {site.name}
              </span>
            </div>
            <p className="mt-4 text-body text-muted-foreground">
              {site.description}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-overline text-muted-foreground">
              Navigate
            </span>
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit text-body text-foreground/75 transition-colors duration-200 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-overline text-muted-foreground">
              Connect
            </span>
            {site.socials.map((s) => {
              const Icon = socialIcons[s.label] ?? Mail;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 text-body text-foreground/75 transition-colors duration-200 hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                  {s.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center border-t border-border pt-6 text-caption text-muted-foreground">
          <span>
            © {year} {profile.name}. All rights reserved.
          </span>
        </div>
      </PageContainer>
    </footer>
  );
}
