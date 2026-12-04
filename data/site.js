// Global site configuration: nav, socials, tech strip, contact defaults.

import { profile } from "./profile";

export const site = {
  name: profile.name,
  domain: "ayankhan.dev",
  description:
    "Portfolio of Engineer Salman Ramzan — full-stack engineer building agentic developer tools, headless CMS products, and SaaS platforms.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socials: [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Email", href: `mailto:${profile.email}` },
  ],
};

export const techStack = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Zustand",
  "Framer Motion",
  "Cloudflare R2",
  "Vercel",
  "Stripe",
];
