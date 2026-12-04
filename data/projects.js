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
    slug: "koder",
    name: "Koder",
    tagline:
      "A web-based agentic app builder that turns a prompt into a plan, generated Next.js source, and a project workspace.",
    category: "AI Tool",
    status: "In Development",
    year: "2026",
    role: "Creator & Lead Engineer",
    accent: "#38bdf8",
    githubUrl: "https://github.com/SalmanRamzan/koder",
    overview: {
      problem:
        "Getting from an app idea to a working codebase usually means repeating planning, scaffolding, and validation by hand. Koder puts those steps into a guided build workflow while keeping the generated source available to inspect and download.",
      audience:
        "Founders and developers who want a head start on a modern web app and the ability to take the generated code forward themselves.",
    },
    tech: [
      "Next.js App Router",
      "React",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Zod",
      "Zustand",
      "Supabase",
      "E2B",
      "Cloudflare R2",
    ],
    features: [
      {
        title: "Prompt-to-plan workflow",
        description:
          "Validates an app request, produces a structured plan, and runs dependency-ordered tasks to generate project files.",
      },
      {
        title: "Offline starter mode",
        description:
          "Builds a deterministic Next.js starter without an LLM key; a configured model can later handle planning and code generation.",
      },
      {
        title: "Editable UI blocks",
        description:
          "A gallery of reusable sections lets users preview and configure content and appearance before including blocks in a plan.",
      },
      {
        title: "Source workspace and export",
        description:
          "Streams task progress, shows generated files, and packages the source as a downloadable archive.",
      },
      {
        title: "Optional live preview",
        description:
          "When E2B is configured, an isolated sandbox installs and compiles generated projects for temporary previews.",
      },
    ],
    architecture: {
      title: "From prompt to source",
      description:
        "Koder validates a prompt against a strict plan schema, builds a task graph, and writes Next.js source from registered blocks and generators. Project progress is persisted and streamed to the workspace; optional model and sandbox services extend the workflow.",
      points: [
        "Validated plans and a dependency-ordered task graph",
        "Deterministic starter generation with an optional model path",
        "Static plan preview, with isolated E2B previews when configured",
        "Downloadable source and reviewed provider integrations",
      ],
    },
    challenges: [
      {
        title: "Keeping generated code reviewable",
        description:
          "Generated files are exposed in the project workspace and checked for allowed paths, imports, exports, syntax, and size before they are saved.",
      },
      {
        title: "Useful builds without a model key",
        description:
          "An explicit offline mode runs the same plan schema through deterministic generators, so users can try the workflow before connecting a provider.",
      },
      {
        title: "Safe previews and integrations",
        description:
          "Temporary live previews run in an isolated sandbox, while publishing and migration actions require project-owner review and configured credentials.",
      },
    ],
  },
  {
    slug: "nexis",
    name: "Nexis",
    tagline:
      "A headless CMS that builds content types and CRUD APIs on a user's own Supabase project, with Cloudflare R2 media.",
    category: "Headless CMS",
    status: "In Development",
    year: "2026",
    role: "Creator & Lead Engineer",
    accent: "#2dd4bf",
    githubUrl: "https://github.com/SalmanRamzan/Nexis",
    overview: {
      problem:
        "A traditional CMS can make content modeling convenient while locking data into its own service. Nexis gives teams a visual editing experience while keeping the content in their own Supabase Postgres database.",
      audience:
        "Teams and developers who want a headless CMS, generated content APIs, and direct ownership of their data and storage.",
    },
    tech: [
      "Next.js App Router",
      "React",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Zod",
      "Zustand",
      "Supabase",
      "Cloudflare R2",
      "Neon Postgres",
      "Better Auth",
    ],
    features: [
      {
        title: "Visual content-type builder",
        description:
          "Define fields in the UI, inspect the generated SQL, and apply versioned schema changes to the connected Supabase project.",
      },
      {
        title: "Content and revision management",
        description:
          "Create and edit entries with drafts, publishing states, and revision history for each content type.",
      },
      {
        title: "Headless delivery API",
        description:
          "Serve published entries through an API keyed to the project and content type, with scoped API-key access.",
      },
      {
        title: "Bring your own data and media",
        description:
          "Content stays in the user's Supabase Postgres; media uploads use an optionally connected Cloudflare R2 bucket.",
      },
      {
        title: "Project administration",
        description:
          "Manage members, access roles, API keys, webhooks, and an audit log from the CMS workspace.",
      },
    ],
    architecture: {
      title: "A CMS with two data planes",
      description:
        "Nexis uses a Neon-backed control plane for accounts, projects, members, and encrypted connections. Each user's Supabase project is the content data plane, with real tables per content type and a delivery API for published entries. Cloudflare R2 handles optional media storage.",
      points: [
        "Next.js App Router UI with Tailwind CSS v4 and shadcn/ui",
        "Zod validation and Zustand for small UI state",
        "Versioned SQL migrations and per-type tables in user-owned Supabase",
        "Neon and Better Auth for accounts and project access",
        "Cloudflare R2 uploads through presigned URLs",
      ],
    },
    challenges: [
      {
        title: "Schema changes users can trust",
        description:
          "The content-type builder previews SQL before applying a migration, making database changes visible and reviewable.",
      },
      {
        title: "Separating platform and content data",
        description:
          "The control plane stores account and connection metadata, while the user's own Supabase project holds the content and its history.",
      },
      {
        title: "Protecting connected credentials",
        description:
          "Project secrets remain on the server, with encrypted storage and access checks around content and API operations.",
      },
    ],
  },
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
    slug: "cv-craft",
    name: "CV Craft",
    tagline:
      "Build a resume that gets you hired. Land your dream job with a polished, ATS-friendly resume in minutes.",
    category: "Tool",
    status: "Live",
    year: "2025",
    role: "Creator & Engineer",
    accent: "#f59e0b",
    liveUrl: "https://cv-craft-one.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan",
    overview: {
      problem:
        "Most resumes live as fragile Word docs that break with every edit and quietly fail ATS scans. CV Craft turns a career into structured data and renders it into a clean, consistent document every single time — so candidates always put their best foot forward.",
      audience:
        "Job seekers, fresh graduates, and career switchers who want a maintainable, ATS-friendly resume without paying a designer or learning a design tool.",
    },
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Zod",
      "Zustand",
      "HTML2PDF / jsPDF",
      "Vercel",
    ],
    features: [
      {
        title: "Structured resume builder",
        description:
          "Fill in personal info, experience, education, skills, and projects through a guided, step-by-step editor — no formatting guesswork.",
      },
      {
        title: "Multiple ATS-friendly templates",
        description:
          "Pick a template that matches your industry and seniority; all templates share the same underlying schema so switching is instant.",
      },
      {
        title: "Live preview",
        description:
          "See your resume update in real time as you type, with a print-accurate preview powered by shared schema types.",
      },
      {
        title: "One-click PDF download",
        description:
          "Export to a clean, ATS-readable PDF with embedded fonts — ready to send to recruiters and upload to job portals.",
      },
      {
        title: "100% free, no signup",
        description:
          "No account required, no paywall, no watermark. Build, preview, and download as many resumes as you need.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "CV Craft is a single-page Next.js app where a Zod-validated schema is the source of truth for every resume. The editor, preview, and PDF exporter all consume the same shape so what you see is exactly what you ship. State is managed locally with Zustand so the experience stays instant and offline-friendly.",
      points: [
        "Zod schema shared between editor, preview, and exporter",
        "Zustand-powered local state for instant edits",
        "Template system driven from a single data model",
        "Client-side PDF generation for fast, free downloads",
        "Zero backend — fully static, deployable to any edge host",
      ],
    },
    challenges: [
      {
        title: "ATS readability vs. visual design",
        description:
          "Designing templates that look modern while still parsing cleanly by ATS systems meant disciplined use of semantic HTML and standard fonts.",
      },
      {
        title: "Print-accurate preview",
        description:
          "Matching the on-screen preview to the exported PDF pixel-for-pixel required unifying typography, spacing, and pagination rules across both render paths.",
      },
      {
        title: "Zero-friction experience",
        description:
          "Keeping it truly free with no signup meant designing the entire flow — autosave, persistence, and download — to work without an account.",
      },
    ],
    screenshots: [
      {
        title: "Guided editor",
        description: "Step-by-step form that turns your story into structured data.",
      },
      {
        title: "Live preview",
        description: "Watch your resume take shape as you type.",
      },
      {
        title: "Template gallery",
        description: "ATS-friendly templates for every career stage.",
      },
      {
        title: "One-click PDF export",
        description: "Download a polished, recruiter-ready PDF in seconds.",
      },
    ],
  },
  {
    slug: "ticket-karu",
    name: "Ticket Karu",
    tagline:
      "One app for every journey. Book movies, events, buses, trains and hotels across Pakistan — and chain them together.",
    category: "Web App",
    status: "Live",
    year: "2025",
    role: "Full-stack Engineer",
    accent: "#ef4444",
    liveUrl: "https://ticket-karu.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan",
    overview: {
      problem:
        "Booking a movie ticket, a bus seat, and a hotel room in Pakistan means jumping between three or four apps, each with its own account, payment method, and UX. Ticket Karu unifies the whole journey into one flow.",
      audience:
        "Everyday Pakistani travellers and event-goers who want to plan and book an entire outing — from transport to show to stay — in a single place.",
    },
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Zustand",
      "Mock API / REST",
      "Vercel",
    ],
    features: [
      {
        title: "Movies, events & travel in one place",
        description:
          "Browse now-showing movies, upcoming events, bus routes, train rides, and hotels — all from a single home feed.",
      },
      {
        title: "Interactive seat selection",
        description:
          "Pick your seats visually with a live availability map for cinemas, buses, and trains.",
      },
      {
        title: "Journey chaining",
        description:
          "Book a bus, then a hotel at the destination, then a movie for the evening — Ticket Karu stitches them into a single itinerary.",
      },
      {
        title: "Local-first payments",
        description:
          "Designed around Pakistani payment flows — including local card rails and wallet-friendly checkout.",
      },
      {
        title: "Mobile-first UI",
        description:
          "Built phone-first with fluid animations, quick filters, and a layout that feels native on small screens.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "Ticket Karu is a Next.js App Router app with a modular catalog layer for each vertical (movies, events, transport, hotels). Client state lives in Zustand stores keyed by journey, and a shared itinerary service stitches bookings from multiple verticals into one cohesive plan.",
      points: [
        "Vertical-based catalog modules sharing a common booking schema",
        "Zustand stores scoped per journey for fast, predictable updates",
        "Shared itinerary service to chain bookings across categories",
        "Mobile-first responsive layout with Framer Motion micro-interactions",
        "Mock REST API today, swappable for live regional providers",
      ],
    },
    challenges: [
      {
        title: "Unifying five verticals",
        description:
          "Each vertical (movies, events, buses, trains, hotels) has its own data shape and UX conventions — designing a shared schema and flow without losing category-specific feel was a balancing act.",
      },
      {
        title: "Journey chaining UX",
        description:
          "Letting users compose a multi-leg journey without overwhelming them required a clear visual model — one itinerary card, with each step editable on its own.",
      },
      {
        title: "Local payment reality",
        description:
          "Aligning the payment flow with how Pakistanis actually pay — mix of cards, wallets, and bank transfers — drove the entire checkout design.",
      },
    ],
    screenshots: [
      {
        title: "Home feed",
        description: "Every vertical — movies, events, travel, stays — in one scroll.",
      },
      {
        title: "Movie & event details",
        description: "Showtimes, venues, and tickets in a clean detail view.",
      },
      {
        title: "Bus & train booking",
        description: "Route search with seat selection and fare breakdown.",
      },
      {
        title: "Hotel stays",
        description: "Curated hotel listings with photos, amenities, and pricing.",
      },
      {
        title: "Journey itinerary",
        description: "Chain bookings into a single plan for the whole trip.",
      },
    ],
  },
  {
    slug: "gree-souq",
    name: "Gree Souq",
    tagline:
      "Bring nature's touch to your home. Discover premium indoor plants, pots, and gardening essentials — carefully curated.",
    category: "E-commerce",
    status: "Live",
    year: "2025",
    role: "Frontend Engineer",
    accent: "#10b981",
    liveUrl: "https://greensouq-cyan.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan",
    overview: {
      problem:
        "Buying plants online usually means inconsistent care info, ugly product photos, and no sense of how a plant will look in your space. Gree Souq treats greenery like the design object it is.",
      audience:
        "Plant lovers, urban gardeners, and home decor enthusiasts who want a curated, trustworthy marketplace for indoor plants and pots.",
    },
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Lucide Icons",
      "Vercel",
    ],
    features: [
      {
        title: "Curated plant catalog",
        description:
          "Hand-picked indoor plants, succulents, and air-purifying varieties — each with care guides and styling tips.",
      },
      {
        title: "Pots & planters",
        description:
          "Matching pots, planters, and self-watering options to complement every plant and every interior.",
      },
      {
        title: "Gardening essentials",
        description:
          "Soil mixes, fertilizers, pruning tools, and accessories grouped to make starting (or upgrading) a garden effortless.",
      },
      {
        title: "Care-first product pages",
        description:
          "Every product page includes light, water, and humidity needs so customers buy with confidence.",
      },
      {
        title: "Modern storefront UI",
        description:
          "Lush imagery, generous whitespace, and smooth animations make browsing feel like a calm garden walk.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "Gree Souq is a Next.js storefront with a category-driven catalog (plants, pots, essentials) rendered through reusable product card and detail components. Framer Motion powers the gentle entrance animations that give the brand its calm, premium feel.",
      points: [
        "Category-driven catalog with reusable ProductCard and ProductDetail",
        "Care metadata embedded in the product schema",
        "Static-first Next.js app deployable to any edge host",
        "Framer Motion for soft, organic page transitions",
        "Tailwind design tokens tuned to a green, earthy palette",
      ],
    },
    challenges: [
      {
        title: "Selling a sensory product online",
        description:
          "Plants are tactile and visual — building product cards that communicate care, size, and vibe through imagery and microcopy alone took careful design.",
      },
      {
        title: "Calm, premium feel",
        description:
          "Avoiding the cluttered, busy feel of typical e-commerce while still surfacing 30+ SKUs meant disciplined typography and a strict grid.",
      },
      {
        title: "Care information at scale",
        description:
          "Embedding care info into every product without bloating the page required a structured schema and a collapsible detail pattern.",
      },
    ],
    screenshots: [
      {
        title: "Homepage",
        description: "Lush hero with curated plant collections.",
      },
      {
        title: "Plants catalog",
        description: "Indoor plants with care badges and pricing.",
      },
      {
        title: "Pots & planters",
        description: "Matching pots for every aesthetic.",
      },
      {
        title: "Product detail",
        description: "Care guide, sizes, and styling tips on every page.",
      },
    ],
  },
  {
    slug: "glowing-cosmetics",
    name: "Glowing Cosmetics",
    tagline:
      "Elevate your fashion. Discover premium clothing that blends timeless elegance with modern comfort.",
    category: "E-commerce",
    status: "Live",
    year: "2025",
    role: "Frontend Engineer",
    accent: "#ec4899",
    liveUrl: "https://glowing-evny.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan",
    overview: {
      problem:
        "Fast fashion is loud, luxury fashion is unreachable — there's a missing middle for everyday wear that feels premium without the premium price tag. Glowing Cosmetics fills that gap.",
      audience:
        "Style-conscious shoppers who want elegant, well-made clothing that works for both office and evening — without paying boutique markups.",
    },
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Lucide Icons",
      "Vercel",
    ],
    features: [
      {
        title: "Curated clothing line",
        description:
          "A tight, taste-led selection of dresses, tops, and accessories — every piece passes a fit and fabric review.",
      },
      {
        title: "Editorial product pages",
        description:
          "Magazine-style product photography paired with fabric, fit, and styling notes on every PDP.",
      },
      {
        title: "Lookbook collections",
        description:
          "Shoppable lookbooks group pieces into complete outfits so customers can buy a vibe, not just a SKU.",
      },
      {
        title: "Size & fit guidance",
        description:
          "Clear size charts, model stats, and fit notes on every product reduce returns and build trust.",
      },
      {
        title: "Premium storefront UX",
        description:
          "Slow, confident animations and editorial typography make the brand feel like the product feels: refined.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "Glowing Cosmetics is a Next.js storefront that treats each collection as a first-class entity. Lookbook pages compose multiple product cards into a single editorial layout, while a shared product detail template keeps PDPs consistent across categories.",
      points: [
        "Lookbook-driven catalog with reusable product and collection templates",
        "Shared PDP schema with embedded fit and fabric metadata",
        "Static-first Next.js app, edge-deployable",
        "Framer Motion for editorial-grade scroll and entrance animations",
        "Design tokens tuned to a warm, fashion-forward palette",
      ],
    },
    challenges: [
      {
        title: "Editorial feel without the bloat",
        description:
          "Magazine-style layouts are tempting to over-design — keeping pages fast meant disciplined use of imagery sizes and animation budgets.",
      },
      {
        title: "Selling outfits, not SKUs",
        description:
          "Shifting the mental model from 'one product' to 'a complete look' required lookbook pages and product bundling that still let customers buy individual pieces.",
      },
      {
        title: "Trust at a new brand",
        description:
          "Convincing first-time shoppers required aggressive use of fit info, model stats, and clear returns policy surfaced throughout the funnel.",
      },
    ],
    screenshots: [
      {
        title: "Homepage",
        description: "Editorial hero with seasonal collection highlights.",
      },
      {
        title: "Shop the collection",
        description: "Tightly curated clothing grid.",
      },
      {
        title: "Lookbook",
        description: "Shoppable outfits styled end-to-end.",
      },
      {
        title: "Product detail",
        description: "Fabric, fit, and styling notes on every PDP.",
      },
    ],
  },
  {
    slug: "flixnet",
    name: "Flixnet",
    tagline:
      "A Netflix-inspired streaming UI built on top of the TMDB API — browse, search, and queue what to watch next.",
    category: "Clone",
    status: "Live",
    year: "2024",
    role: "Frontend Engineer",
    accent: "#dc2626",
    liveUrl: "https://flixnet-jade.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan",
    overview: {
      problem:
        "Streaming catalogs are massive and hard to navigate. Flixnet rebuilds the Netflix-style browse experience on top of TMDB's rich metadata so discovering what to watch feels fast and fun.",
      audience:
        "Movie and TV fans who want a clean, modern streaming UI to browse trending, top-rated, and genre-specific titles.",
    },
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TMDB API",
      "Framer Motion",
      "Lucide Icons",
      "Vercel",
    ],
    features: [
      {
        title: "TMDB-powered catalog",
        description:
          "Live data from The Movie Database — trending, popular, top-rated, and now-playing across movies and TV.",
      },
      {
        title: "Genre rows",
        description:
          "Horizontal rails per genre with smooth horizontal scroll and snap behaviour, just like the apps users already love.",
      },
      {
        title: "Detail pages with trailers",
        description:
          "Click any title for synopsis, cast, ratings, and an embedded trailer — everything you need to decide what to watch.",
      },
      {
        title: "Search",
        description:
          "Fast, debounced search across movies and TV with poster thumbnails and direct links to detail pages.",
      },
      {
        title: "Responsive hero banner",
        description:
          "A full-bleed hero rotates featured titles with autoplay-friendly transitions and clear play / more info CTAs.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "Flixnet is a Next.js App Router app that talks directly to the TMDB API from server components, hydrating genre rows and detail pages with rich metadata. The client adds horizontal scroll, search debouncing, and Framer Motion transitions on top.",
      points: [
        "Server components fetch TMDB data, client handles interactivity",
        "Reusable Row, HeroBanner, and DetailCard primitives",
        "Debounced search with cancelable fetch for snappy typing",
        "TMDB image configuration centralized for consistent poster sizing",
        "Fully responsive across phone, tablet, and TV-sized viewports",
      ],
    },
    challenges: [
      {
        title: "Image performance at scale",
        description:
          "TMDB posters vary wildly in size and quality — centralizing the image config and using Next's image optimization kept pages fast.",
      },
      {
        title: "Smooth horizontal rails",
        description:
          "Snappy horizontal scroll with proper keyboard and touch support took iteration on scroll-snap and arrow controls.",
      },
      {
        title: "Rate limits",
        description:
          "TMDB's free tier has rate limits — caching server fetches and batching genre lookups kept the app well under quota.",
      },
    ],
    screenshots: [
      {
        title: "Home",
        description: "Hero banner + trending, top-rated, and genre rails.",
      },
      {
        title: "Browse by genre",
        description: "Dedicated rows for Action, Comedy, Drama, and more.",
      },
      {
        title: "Detail page",
        description: "Synopsis, cast, ratings, and embedded trailer.",
      },
      {
        title: "Search",
        description: "Debounced search across movies and TV.",
      },
    ],
  },
  {
    slug: "one-uix",
    name: "One UIX",
    tagline:
      "A React component library — copy-paste UI primitives and patterns that ship fast and look polished out of the box.",
    category: "Library",
    status: "Live",
    year: "2025",
    role: "Author & Maintainer",
    accent: "#8b5cf6",
    liveUrl: "https://one-uix.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan",
    overview: {
      problem:
        "Most component libraries force you into a design system, a build step, or a runtime. One UIX gives you the visual polish of a design system with the simplicity of copy-paste — drop the component in, tweak the props, ship.",
      audience:
        "Frontend developers and small teams who want polished UI without committing to a heavy dependency or a new build pipeline.",
    },
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide Icons",
      "shadcn-style primitives",
      "Vercel",
    ],
    features: [
      {
        title: "Copy-paste components",
        description:
          "Every component ships as plain JSX + Tailwind — no runtime, no peer-dependency hell, no version lock-in.",
      },
      {
        title: "Polished by default",
        description:
          "Buttons, cards, inputs, badges, animated sections, and more — themed and motion-tuned out of the box.",
      },
      {
        title: "Live preview & code view",
        description:
          "Every component page shows a live preview alongside the source so you can copy with confidence.",
      },
      {
        title: "Accessible primitives",
        description:
          "Keyboard, focus, and ARIA semantics baked in so you get good UX without thinking about it.",
      },
      {
        title: "Composable patterns",
        description:
          "Sections and patterns (heroes, feature grids, CTAs) show how to combine primitives into real UI.",
      },
    ],
    architecture: {
      title: "Architecture at a glance",
      description:
        "One UIX is a Next.js documentation site where each route is a component or pattern page. The 'library' itself is just source files users copy from the docs — there is no package to install, no runtime to ship.",
      points: [
        "Docs-driven: every component is a Next.js route with preview + source",
        "Tailwind-based design tokens shared across all components",
        "Framer Motion variants reused for entrance and interaction animations",
        "shadcn-style primitives extended with project-specific polish",
        "Zero-install distribution — pure copy-paste consumption",
      ],
    },
    challenges: [
      {
        title: "Distribution without a package",
        description:
          "Deciding to ship as a docs site (copy-paste) instead of an npm package traded install convenience for total flexibility — and the docs had to be excellent to make up for it.",
      },
      {
        title: "Consistent motion language",
        description:
          "Keeping entrance, hover, and interaction animations feeling like one product meant building a small set of Framer Motion variants and reusing them everywhere.",
      },
      {
        title: "Accessibility as a feature",
        description:
          "Baking keyboard, focus, and ARIA semantics into every primitive by default meant treating a11y as a non-negotiable design constraint, not a checklist.",
      },
    ],
    screenshots: [
      {
        title: "Home",
        description: "Hero introducing the library and its philosophy.",
      },
      {
        title: "Component docs",
        description: "Live preview alongside copy-ready source.",
      },
      {
        title: "Patterns",
        description: "Composable sections and full UI patterns.",
      },
      {
        title: "Foundations",
        description: "Colors, typography, and motion tokens.",
      },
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
