// Static profile / about data. Imported by About page and layout components.

export const profile = {
  name: "Engineer Salman Ramzan",
  firstName: "Salman",
  role: "SaaS Founder & Full-stack Engineer",
  location: "Pakistan",
  email: "hello@ayankhan.dev",
  github: "https://github.com/SalmanRamzan",
  linkedin: "https://linkedin.com/in/yourname",
  available: true,
  availabilityNote:
    "Currently building Nexoas and taking on a small number of advisory and freelance engagements.",
  shortBio:
    "I'm a full-stack developer who builds complete products, not just features. My focus is architecture that survives growth — multi-tenant systems, clean data boundaries, and patterns that stay consistent whether I'm shipping alone or handing off to another developer. Currently building Nexoas, a multi-tenant SaaS e-commerce platform, and CV Craft, a resume builder — both from schema to shipped UI.",
  bio: "I graduated in Computer Science from FAST-NUCES Lahore (2010–2014), and since then I've been almost entirely self-directed in how I build software — picking a stack, sticking with it long enough to actually master it, and going deep rather than wide.\n\nMy approach to building apps starts with the data model, not the UI. Before I write a single component, I want the schema right — proper relationships, RLS policies, and boundaries that won't need to be re-architected six months in. I've written full multi-tenant schemas from scratch (Nexoas has 38 migrations covering everything from theming to trial dunning) because I'd rather spend the extra week upfront than fight the database later.\n\nI'm strict about architecture patterns even when I'm the only developer on a project. I enforce a repository pattern — all database calls live in one layer, components never touch the database directly, hooks mediate between the two. It feels like overhead on day one and pays for itself by month three, especially when I come back to a codebase after weeks away or hand pieces of it off.\n\nI care about consistency more than cleverness. I'd rather have one correct pattern used everywhere than five clever one-offs. That's true for component design (black-box components — props and callbacks only, no reaching into internals), for theming (CSS custom properties driven by data, not hardcoded Tailwind classes), and for how I write documentation that AI coding tools and future-me can both follow.\n\nI build end-to-end: schema, backend logic, admin interfaces, customer-facing storefronts, billing integration, deployment. I've evaluated and integrated payment infrastructure for the Pakistani market (JazzCash, EasyPaisa, Raast QR, payment aggregators), picked billing providers based on real payout constraints (Paddle over Lemon Squeezy), and made deliberate scope cuts to ship faster without cutting corners that matter.\n\nRight now I'm building two products in parallel — Nexoas, a multi-tenant e-commerce SaaS for Pakistani SMB merchants, and CV Craft, a resume builder — both using the same disciplined stack: Next.js App Router, Supabase, Tailwind, Zustand, and Zod.",
  photo: "/profile.jpg",
  resumeUrl: "/resume.pdf",
};

export const timeline = [
  {
    year: "2025 – Present",
    title: "Founder & Full-Stack Developer — Nexoas",
    subtitle: "Multi-tenant SaaS e-commerce platform",
    description:
      "Building a multi-tenant SaaS e-commerce platform for Pakistani SMB merchants from the ground up. Designed and implemented a 38-migration Supabase schema covering multi-tenancy, per-store theming, product/order management, subscription billing, and staff permissions. Built Store Admin, Storefront, and Super Admin as three isolated layers sharing one codebase. Evaluated and integrated local payment infrastructure (JazzCash, EasyPaisa, Raast QR) and subscription billing (Paddle).",
  },
  {
    year: "2025 – Present",
    title: "Founder & Full-Stack Developer — CV Craft",
    subtitle: "Resume builder SaaS",
    description:
      "Designing and building a resume builder SaaS with a JSONB-based flexible resume schema, live editing/preview, and export functionality. Architected the full data layer in Supabase with row-level security and sharing permissions before writing any UI.",
  },
  {
    year: "2019 – Present",
    title: "Independent Full-Stack Developer",
    subtitle: "Self-directed product work",
    description:
      "Self-directed development across multiple product concepts, refining a consistent architectural approach — Next.js App Router, Supabase, Tailwind, shadcn/ui — applied across every project regardless of domain. Established personal engineering standards (repository pattern, black-box components, scoped theming) that I now bring to every new build from day one.",
  },
];

export const skillCategories = [
  {
    title: "Languages & Frameworks",
    skills: ["JavaScript", "React", "Next.js", "Node.js", "TypeScript"],
  },
  {
    title: "Frontend & Design",
    skills: ["Tailwind CSS", "Framer Motion", "shadcn/ui", "Figma", "Accessibility"],
  },
  {
    title: "Backend & Data",
    skills: ["PostgreSQL", "Supabase", "Redis", "Zod", "Repository Pattern"],
  },
  {
    title: "Infra & Tooling",
    skills: ["Cloudflare R2", "Vercel", "Paddle", "Stripe", "CI/CD"],
  },
];

export const beyondCode = [
  "Mentoring early-career engineers",
  "Writing about SaaS architecture",
  "Teaching technical concepts in plain language",
];
