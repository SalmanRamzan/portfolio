// Static project data. Components import from here — never hardcode content in JSX.
// Each project is rendered by the single dynamic template at /projects/[slug].

// Builds a screenshot list for a Nexoas layer from its folder, filename prefix, and count.
function layerScreenshots(folder, prefix, count, title, description) {
  return Array.from({ length: count }, (_, i) => ({
    src: `/Nexoas Pics/${folder}/${prefix}-${String(i + 1).padStart(2, "0")}.png`,
    title: `${title} — screen ${String(i + 1).padStart(2, "0")}`,
    description,
  }));
}

export const projects = [
  {
    slug: "nexoas",
    name: "Nexoas",
    tagline:
      "Multi-tenant SaaS e-commerce platform built for Pakistani small and medium businesses.",
    category: "SaaS",
    status: "Live",
    year: "2025",
    role: "Founder & Lead Engineer",
    accent: "#6366f1",
    logo: "/nexoas-favicon-new.png",
    nameLogo: "/nexaos-logo-new.png",
    favicon: "/nexoas-favicon-new.png",
    liveUrl: "https://nexoas.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan",
    overview: {
      problem:
        "Pakistani SMB merchants are locked out of modern commerce tooling — global platforms ignore local payment rails, tax rules, and the realities of running a store on a thin margin. Nexoas gives them a storefront that feels native, not bolted on.",
      audience:
        "Local retailers, boutique brands, and wholesalers who need a multi-store backend without enterprise pricing or engineering overhead.",
    },
    tech: [
      "Next.js (App Router, JS)",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Zod",
      "Zustand",
      "Lucide Icons",
      "Supabase",
      "Cloudflare R2",
      "Vercel",
    ],
    features: [
      {
        title: "Six layers, one platform",
        description:
          "SaaS landing, auth, onboarding, store admin, tenant storefront, and a platform super admin — six distinct layers sharing one data core.",
      },
      {
        title: "Per-store theming",
        description:
          "Every tenant gets a fully branded storefront driven by CSS custom properties — no rebuild, no fork.",
      },
      {
        title: "Repository pattern core",
        description:
          "A clean data layer keeps business logic decoupled from Supabase, making the 38-migration schema safe to evolve.",
      },
      {
        title: "Local-first billing",
        description:
          "Paddle billing integration tuned for regional tax and currency handling out of the box.",
      },
      {
        title: "Asset pipeline",
        description:
          "Product media streams from Cloudflare R2 with automatic resizing and edge caching.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "Nexoas is composed of six layers — a SaaS marketing site, auth, merchant onboarding, a store admin dashboard, per-tenant storefronts, and a platform super admin. A Next.js App Router frontend talks to a Supabase Postgres backend through a repository layer; tenant resolution happens at the edge, store themes compile from per-tenant CSS variables, and media is served from Cloudflare R2.",
      points: [
        "Six product layers sharing one repository-pattern core",
        "38-version migration history, fully reversible",
        "Edge tenant resolution with cookie-based store context",
        "Repository pattern isolating domain logic from the data adapter",
        "Paddle webhooks reconciled in a durable queue",
      ],
    },
    challenges: [
      {
        title: "Multi-tenant isolation",
        description:
          "Guaranteeing strict row-level separation across 38 migrations without leaking data between stores required disciplined RLS policies and a tested repository boundary.",
      },
      {
        title: "Per-store theming at scale",
        description:
          "Compiling tenant CSS variables at request time without a flash of unstyled content meant precomputing theme tokens and inlining a critical stylesheet.",
      },
      {
        title: "Regional billing",
        description:
          "Paddle's global model needed careful mapping to Pakistani tax and currency rules so merchants never over- or under-charge.",
      },
    ],
    layers: [
      {
        key: "saas",
        name: "SaaS Landing",
        description:
          "The marketing site for Nexoas itself — pitched in both light and dark mode.",
        screenshots: layerScreenshots(
          "Saas",
          "saas",
          18,
          "SaaS landing",
          "Nexoas marketing landing page."
        ),
      },
      {
        key: "auth",
        name: "Auth",
        description:
          "Sign up, sign in, and account recovery for merchants and shoppers.",
        screenshots: layerScreenshots(
          "Auth",
          "auth",
          3,
          "Auth",
          "Authentication flows."
        ),
      },
      {
        key: "onboarding",
        name: "Onboarding",
        description:
          "A guided store-setup wizard that takes a new merchant from signup to a live store.",
        screenshots: layerScreenshots(
          "Onboarding",
          "onboarding",
          6,
          "Onboarding",
          "Merchant onboarding wizard."
        ),
      },
      {
        key: "storeadmin",
        name: "Store Admin",
        description:
          "The merchant dashboard — products, orders, theming, billing, and store settings.",
        screenshots: layerScreenshots(
          "Storeadmin",
          "storeadmin",
          49,
          "Store admin",
          "Merchant admin dashboard."
        ),
      },
      {
        key: "storefront",
        name: "Storefront",
        description:
          "The tenant-branded storefront customers actually shop on, themed per store.",
        screenshots: layerScreenshots(
          "Storefront",
          "storefront",
          21,
          "Storefront",
          "Tenant storefront."
        ),
      },
      {
        key: "superadmin",
        name: "Super Admin",
        description:
          "Platform-level admin for managing tenants, plans, and billing. Screenshots coming soon.",
        screenshots: [],
      },
    ],
  },
  {
    slug: "ticket-booking-app",
    name: "Ticket Booking App",
    tagline:
      "Event and travel ticket booking platform with interactive seat selection and secure payments.",
    category: "Web App",
    status: "Live",
    year: "2024",
    role: "Full-stack Engineer",
    accent: "#10b981",
    liveUrl: "https://tickets.example.com",
    githubUrl: "https://github.com/yourname/ticket-booking",
    overview: {
      problem:
        "Buying tickets online is still clunky — fixed maps, surprise fees, and no sense of what you're actually picking. This platform makes seat selection feel like part of the event.",
      audience:
        "Event organizers, cinemas, and travel operators who want a self-serve booking flow their customers actually enjoy.",
    },
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Stripe",
      "PostgreSQL",
      "Redis",
    ],
    features: [
      {
        title: "Interactive seat map",
        description:
          "A canvas-rendered seat selector with real-time availability and accessibility labels.",
      },
      {
        title: "Hold & reserve",
        description:
          "Redis-backed seat holds prevent double-booking during the 10-minute checkout window.",
      },
      {
        title: "Instant payments",
        description:
          "Stripe Checkout with saved payment methods and automatic receipt delivery.",
      },
      {
        title: "QR tickets",
        description:
          "Scannable QR passes generated server-side and delivered by email.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "A Next.js frontend renders the seat map while a Redis layer holds short-lived seat locks. PostgreSQL is the source of truth for inventory; Stripe handles payments and webhooks reconcile orders.",
      points: [
        "Redis seat holds with TTL-based expiry",
        "Optimistic UI with server-authoritative inventory",
        "Idempotent Stripe webhook handler",
        "Server-generated QR tickets",
      ],
    },
    challenges: [
      {
        title: "Race conditions on seats",
        description:
          "Two users grabbing the same seat at once meant building a Redis lock with graceful fallback to the Postgres constraint.",
      },
      {
        title: "Smooth seat rendering",
        description:
          "Thousands of seats needed to render at 60fps, so the map moved to a canvas with a virtualized hit-test layer.",
      },
      {
        title: "Payment reconciliation",
        description:
          "Network failures mid-checkout required an idempotent webhook design so orders never duplicated or stalled.",
      },
    ],
    screenshots: [
      { title: "Seat selection", description: "Interactive map with live availability." },
      { title: "Checkout", description: "Stripe-powered, fee-transparent checkout." },
      { title: "My tickets", description: "QR passes ready for the door." },
    ],
  },
  {
    slug: "cv-craft",
    name: "CV Craft",
    tagline:
      "A resume builder that turns structured data into pixel-perfect, export-ready PDFs.",
    category: "Tool",
    status: "Live",
    year: "2024",
    role: "Creator & Engineer",
    accent: "#f59e0b",
    liveUrl: "https://cvcraft.example.com",
    githubUrl: "https://github.com/yourname/cv-craft",
    overview: {
      problem:
        "Resumes live in fragile Word docs that break on every edit. CV Craft stores your career as data and renders it into a clean, consistent document every time.",
      audience:
        "Job seekers and career coaches who want a maintainable resume that always looks professional.",
    },
    tech: [
      "Next.js",
      "Supabase",
      "Zod",
      "Cloudflare R2",
      "Tailwind CSS",
    ],
    features: [
      {
        title: "JSONB resume schema",
        description:
          "Every resume is validated with Zod and stored as structured JSONB, so templates are swappable.",
      },
      {
        title: "Live preview",
        description:
          "Edits reflect instantly in a print-accurate preview powered by shared schema types.",
      },
      {
        title: "PDF export",
        description:
          "Server-side rendering produces a pixel-perfect PDF with embedded fonts and assets from R2.",
      },
      {
        title: "Template library",
        description:
          "Multiple ATS-friendly templates share one data model — switch without re-entering anything.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "A Zod-validated JSONB schema is the single source of truth. The editor and the PDF renderer both consume the same shape, so what you see is exactly what gets exported. Assets live in Cloudflare R2.",
      points: [
        "Zod schema shared between client editor and server export",
        "JSONB storage enabling schema evolution without migrations",
        "Server-side PDF rendering for consistent output",
        "R2-hosted fonts and template assets",
      ],
    },
    challenges: [
      {
        title: "Preview fidelity",
        description:
          "Matching the on-screen preview to the exported PDF pixel-for-pixel meant unifying the render path between browser and server.",
      },
      {
        title: "Schema evolution",
        description:
          "Storing resumes as JSONB let templates change without migrating every existing document.",
      },
      {
        title: "Export performance",
        description:
          "Generating PDFs on demand at scale required caching rendered documents keyed by content hash.",
      },
    ],
    screenshots: [
      { title: "Editor", description: "Structured, schema-validated editing." },
      { title: "Live preview", description: "Print-accurate in real time." },
      { title: "Exported PDF", description: "ATS-friendly, pixel-perfect output." },
    ],
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectNeighbors(slug) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;
  return { prev, next };
}

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];
