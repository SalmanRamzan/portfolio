// Static profile / about data. Imported by About page and layout components.

export const profile = {
  name: "Engineer Salman Ramzan",
  displayName: "Salman Ramzan",
  firstName: "Salman",
  role: "SaaS Founder & Full-stack Engineer",
  heroTagline: "Full-stack engineer & SaaS founder.",
  heroSummary:
    "I build full-stack products with Next.js, TypeScript, PostgreSQL, and Supabase—from secure data models and APIs to responsive interfaces and deployment. My work on Koder, Nexis, and Nexoas brings together multi-tenant SaaS architecture and agentic AI workflows.",
  location: "Pakistan",
  email: "salman.ramzan23@gmail.com",
  whatsapp: "+923156029913",
  github: "https://github.com/SalmanRamzan",
  available: true,
  availabilityNote:
    "Currently building Koder, Nexis, and Nexoas while taking on a small number of advisory and freelance engagements.",
  shortBio:
    "I'm a full-stack developer building Koder, an agentic app builder, Nexis, a headless CMS on user-owned infrastructure, and Nexoas, a multi-tenant commerce platform. I focus on clean data boundaries, practical workflows, and products that can grow beyond the first release.",
  bio: "I graduated in Computer Science from FAST-NUCES Lahore (2010–2014), and since then I've been almost entirely self-directed in how I build software — picking a stack, sticking with it long enough to actually master it, and going deep rather than wide.\n\nMy approach to building apps starts with the data model, not the UI. Before I write a single component, I want the schema right — proper relationships, RLS policies, and boundaries that won't need to be re-architected six months in. I've written full multi-tenant schemas from scratch (Nexoas has 38 migrations covering everything from theming to trial dunning) because I'd rather spend the extra week upfront than fight the database later.\n\nI'm strict about architecture patterns even when I'm the only developer on a project. I enforce a repository pattern — all database calls live in one layer, components never touch the database directly, hooks mediate between the two. It feels like overhead on day one and pays for itself by month three, especially when I come back to a codebase after weeks away or hand pieces of it off.\n\nI care about consistency more than cleverness. I'd rather have one correct pattern used everywhere than five clever one-offs. That's true for component design (black-box components — props and callbacks only, no reaching into internals), for theming (CSS custom properties driven by data, not hardcoded Tailwind classes), and for how I write documentation that AI coding tools and future-me can both follow.\n\nI build end-to-end: schema, backend logic, admin interfaces, customer-facing storefronts, billing integration, deployment. I've evaluated and integrated payment infrastructure for the Pakistani market (JazzCash, EasyPaisa, Raast QR, payment aggregators), picked billing providers based on real payout constraints (Paddle over Lemon Squeezy), and made deliberate scope cuts to ship faster without cutting corners that matter.\n\nMy current work spans Koder, a prompt-to-project app builder; Nexis, a CMS that keeps content in each user's Supabase project; and Nexoas, a multi-tenant e-commerce SaaS for Pakistani merchants. These products share a practical Next.js, Tailwind, Zod, and Zustand stack, with different data and infrastructure needs.",
  photo: "/salman-ramzan.jpg",
  resumeUrl: "/resume.pdf",
};

export const timeline = [
  {
    year: "2026 – Present",
    title: "Creator & Lead Engineer — Koder",
    subtitle: "Agentic web app builder",
    description:
      "Building a prompt-to-project workflow with validated plans, generated Next.js source, an offline starter mode, and optional model-assisted code generation and sandbox previews.",
  },
  {
    year: "2026 – Present",
    title: "Creator & Lead Engineer — Nexis",
    subtitle: "Bring-your-own-Supabase headless CMS",
    description:
      "Building a visual content-type builder, content editing workflow, and API on top of each user's Supabase project, with optional Cloudflare R2 media storage.",
  },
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
