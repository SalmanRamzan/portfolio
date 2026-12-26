// Static project data. Components import from here — never hardcode content in JSX.
// Each project is rendered by the single dynamic template at /projects/[slug].
import { storefronts, storefrontProjects } from "./storefronts";

export const projects = [
  {
    slug: "docmind",
    name: "DocMind",
    tagline:
      "Ask questions across PDFs, Word documents, and text files. DocMind finds relevant passages and links each answer to the original text.",
    category: "AI Tool",
    status: "Live",
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    accent: "#7564e8",
    featured: false,
    liveUrl: "https://docmind-seven-kohl.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan/DocMind",
    githubPrivate: true,
    overview: {
      problem:
        "Finding a figure in a stack of reports is harder when the question uses different words from the source. I built DocMind to search by meaning and show the surrounding passage so readers can check the answer themselves.",
      audience:
        "Students, researchers, and analysts reviewing reports, study notes, or field observations. The live demo includes sample notes and works without an account.",
    },
    tech: [
      "Next.js App Router", "TypeScript", "Python", "FastAPI", "MiniLM",
      "ONNX Runtime", "NumPy", "IndexedDB", "Tailwind CSS v4", "Zustand", "Vercel",
    ],
    features: [
      {
        title: "Document library",
        description:
          "Organize PDFs, DOCX files, and plain text into separate knowledge bases. Search the whole collection or select individual sources.",
      },
      {
        title: "Semantic search",
        description:
          "MiniLM encodes questions and passages as vectors. DocMind combines similarity scores with keyword matches to rank the evidence.",
      },
      {
        title: "Citations you can open",
        description:
          "Each numbered citation opens the passage behind an excerpt, with the file name and a page or passage reference.",
      },
      {
        title: "Browser history",
        description:
          "Return to earlier questions and their citations in the same browser. Clearing site data removes the saved workspace.",
      },
    ],
    architecture: {
      title: "How a question becomes a cited answer",
      description:
        "FastAPI extracts text and computes embeddings on Vercel. The browser stores passages, vectors, and chats in IndexedDB. For each question, the browser shortlists passages and sends them to FastAPI for ranking and sentence extraction.",
      points: [
        "Overlapping chunks preserve context across passage boundaries.",
        "A quantized MiniLM model produces 384-dimensional vectors on CPU.",
        "The browser compares vectors locally and sends up to 80 candidates for ranking.",
        "The demo quotes source sentences directly and uses no paid language model.",
      ],
    },
    challenges: [
      {
        title: "Keeping answers easy to verify",
        description:
          "A relevant sentence can leave out an important qualification. Opening a citation reveals the surrounding text without leaving the conversation.",
      },
      {
        title: "Working within serverless limits",
        description:
          "The demo caps uploads at 4 MB each and keeps the search index in the browser. Files and questions still travel to Vercel for processing, so the demo is intended for non-sensitive documents.",
      },
    ],
    screenshots: [
      { src: "/project-shots/docmind/workspace.png", title: "Ask DocMind", description: "A workspace with three sample documents and a question box above the sources." },
      { src: "/project-shots/docmind/library.png", title: "Document library", description: "Browse the field notes, survey schedule, and habitat review by file name." },
      { src: "/project-shots/docmind/answer.png", title: "Answer with citations", description: "A question about the survey returns the meadow count alongside numbered references." },
      { src: "/project-shots/docmind/evidence.png", title: "Source passage", description: "Opening the first citation reveals the original field notes and survey context." },
    ],
  },
  {
    slug: "koder",
    name: "Koder",
    tagline:
      "An AI app builder that selects UI pages, blocks, and components for your prompt, then builds a frontend prototype or full-stack Next.js app.",
    category: "AI Tool",
    status: "In Development",
    year: "2026",
    role: "Creator & Lead Engineer",
    accent: "#38bdf8",
    featured: true,
    liveUrl: "https://koder-nine.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan/koder",
    overview: {
      problem:
        "Getting from an app idea to a working codebase means planning the experience, choosing suitable UI pieces, connecting data, and checking the result. Koder combines those steps in a guided build workflow while keeping generated source available to inspect and download.",
      audience:
        "Founders and developers who want a frontend concept with mock data or a full-stack web app built around their own connected services.",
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
          "Interprets an app request, produces a structured plan, selects relevant UI pages, blocks, and components, then runs dependency-ordered build tasks.",
      },
      {
        title: "Frontend or full-stack builds",
        description:
          "Supports a frontend prototype with mock data or a full-stack Next.js app using connected Supabase and Cloudflare R2 services.",
      },
      {
        title: "Reusable UI design system",
        description:
          "A public library of complete pages, reusable blocks, and components supports preview and configuration; the existing UI design workflow remains part of project generation.",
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
      {
        title: "Publishing paths",
        description:
          "Connected GitHub and Vercel accounts can publish generated source and deploy a preview after a successful build.",
      },
    ],
    architecture: {
      title: "From prompt to source",
      description:
        "Koder validates a prompt against a plan schema, selects suitable UI pieces from its page and block catalog, builds a task graph, and writes Next.js source. Project progress is persisted and streamed to the workspace; configured model and sandbox services extend the workflow.",
      points: [
        "Validated plans and a dependency-ordered task graph",
        "Prompt-guided selection of pages, blocks, and components",
        "Mock-data frontend or connected full-stack generation",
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
    screenshots: [
      { src: "/project-shots/koder/home.png", title: "Koder landing page", description: "A prompt-to-project builder with a preview of generated UI." },
      { src: "/project-shots/koder/blocks.png", title: "UI block library", description: "A public gallery for exploring and configuring reusable UI pieces." },
      { src: "/project-shots/koder/workflow.webp", title: "Build options", description: "The public site explains its mock-data and full-stack build paths." },
      { src: "/project-shots/koder/publishing.webp", title: "Publishing workflow", description: "The public site describes GitHub, Vercel, and source export options." },
    ],
  },
  {
    slug: "nexis",
    name: "Nexis",
    tagline:
      "A headless CMS that builds content types and CRUD APIs on a user's own Supabase project, with Cloudflare R2 media.",
    category: "Headless CMS",
    status: "Live",
    year: "2026",
    role: "Creator & Lead Engineer",
    accent: "#2dd4bf",
    featured: true,
    liveUrl: "https://nexis-nine-sepia.vercel.app/",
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
    screenshots: [
      { src: "/project-shots/nexis/home.png", title: "Nexis public landing page", description: "The current public site, branded OwnCMS, showing its content-type builder." },
      { src: "/project-shots/nexis/features.png", title: "CMS features", description: "Content modeling, editorial workflow, and delivery features on the live site." },
      { src: "/project-shots/nexis/login.webp", title: "Nexis sign-in", description: "The public sign-in screen for the CMS workspace." },
    ],
  },
  {
    slug: "ecommerce-bundle",
    name: "Ecommerce Bundle",
    tagline: "Twelve niche storefront concepts, each with its own brand, catalog, shopping flow, and responsive Next.js frontend.",
    category: "Storefront Concepts",
    status: "Live",
    year: "2026",
    role: "Designer & Developer",
    accent: "#c88758",
    featured: false,
    liveUrl: null,
    githubUrl: null,
    overview: {
      problem: "A generic store template rarely fits the visual language of every market. This bundle explores how one reusable commerce architecture can support distinct niches while keeping browsing and checkout patterns familiar.",
      audience: "Brands and founders evaluating storefront directions for fashion, beauty, electronics, home, groceries, wellness, pets, sports, automotive, jewelry, children, and digital goods.",
    },
    tech: ["Next.js App Router", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Lucide", "Local mock data"],
    features: [
      { title: "Twelve distinct catalogs", description: "Each store has six categories, twelve sample products, custom branding, imagery, and color tokens." },
      { title: "Complete browsing flow", description: "Landing pages, searchable shops, filters, sorting, a guided product finder, category pages, and detailed product pages." },
      { title: "Interactive prototype", description: "A browser-local cart and wishlist, checkout preview, account screens, contact form, and newsletter layout." },
      { title: "Clear demo boundaries", description: "Forms and checkout are frontend previews; they do not send messages, create accounts, or collect payments." },
    ],
    architecture: {
      title: "A reusable storefront system",
      description: "The apps share an accessible route and component structure while each repository owns its brand data, product catalog, and sample media. Every app is an independent Next.js deployment.",
      points: ["App Router routes for the full customer journey", "Static catalog data and local demo artwork", "shadcn/ui primitives and a free login block", "Local storage for cart and wishlist state"],
    },
    challenges: [
      { title: "One foundation, twelve identities", description: "Each niche gets tailored copy, categories, colors, and hero imagery without duplicating the underlying shopping logic." },
      { title: "Making demos honest", description: "Checkout, authentication, and policy pages explicitly describe their sample behavior so visitors do not mistake the prototypes for operating stores." },
    ],
    screenshots: [
      { src: "/project-shots/storefronts/fashion-apparel.webp", title: "Morrow storefront", description: "Fashion and apparel storefront concept." },
      { src: "/project-shots/storefronts/electronics.webp", title: "Circuit storefront", description: "Electronics storefront concept." },
      { src: "/project-shots/storefronts/grocery-food.webp", title: "Goodday storefront", description: "Grocery and food storefront concept." },
    ],
    storefronts: storefronts.map((storefront) => ({
      name: storefront.niche,
      slug: storefront.slug,
      projectSlug: `ecommerce-${storefront.slug}`,
      liveUrl: storefront.liveUrl,
      githubUrl: storefront.githubUrl,
    })),
  },
  {
    slug: "nextpress",
    name: "NextPress",
    tagline:
      "An in-progress, single-site CMS with a visual content model, editorial admin, and self-hosted Supabase and Cloudflare R2 integrations.",
    category: "CMS",
    status: "In Development",
    year: "2026",
    role: "Creator & Lead Engineer",
    accent: "#f97316",
    featured: false,
    liveUrl: "https://nextpress-vert.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan/NextPress",
    overview: {
      problem:
        "Teams that want WordPress-style content management often have to choose between a familiar editing workflow and control over their own infrastructure. NextPress is being built as a single-site CMS that can run with the owner's Supabase project and Cloudflare R2 bucket.",
      audience:
        "Developers and site owners who want to manage structured content, users, and media in a modern self-hosted stack.",
    },
    tech: [
      "Next.js App Router",
      "JavaScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Zod",
      "Zustand",
      "Supabase",
      "Cloudflare R2",
      "Vercel",
    ],
    features: [
      {
        title: "Guided installation and admin",
        description:
          "A setup wizard, role-aware admin shell, user management, and settings establish the foundation for a single-site deployment.",
      },
      {
        title: "Structured content",
        description:
          "Content types, custom fields, posts, pages, taxonomies, revision history, drafts, and publishing are implemented in the admin workflow.",
      },
      {
        title: "Media library",
        description:
          "Server-managed uploads use Cloudflare R2, with media records and field integration in the content editor.",
      },
    ],
    architecture: {
      title: "One deployment, one site",
      description:
        "NextPress keeps Supabase access behind repositories, validates inputs with Zod, and combines server actions with database row-level security. The owner connects their own Supabase and R2 resources during setup. The block editor, public theme system, and release hardening are still on the roadmap.",
      points: [
        "Next.js App Router with JavaScript, shadcn/ui, and Tailwind CSS v4",
        "Repository boundary for Supabase data access",
        "Capability checks and row-level security for admin operations",
        "Owner-supplied Supabase and Cloudflare R2 infrastructure",
      ],
    },
    challenges: [
      {
        title: "Keeping permissions consistent",
        description:
          "Admin actions check capabilities while Supabase policies enforce access at the data layer.",
      },
      {
        title: "Making content models flexible",
        description:
          "Custom content types and fields require validation, revision tracking, and predictable CRUD behavior without hand-editing schema for every site.",
      },
    ],
    screenshots: [
      { src: "/project-shots/nextpress/home.webp", title: "NextPress public site", description: "The live introduction to the CMS and its admin interface." },
      { src: "/project-shots/nextpress/features.webp", title: "NextPress capabilities", description: "The public feature and roadmap overview." },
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
    featured: true,
    caseStudy: [
      { title: "The problem", body: "Pakistani merchants need storefronts that fit local operations and payment options while keeping each store's data isolated." },
      { title: "The architecture", body: "I designed six product layers around a shared repository boundary and a 38-migration Supabase schema. Row-level security and per-store themes keep tenant data and presentation separate." },
      { title: "Payments and delivery", body: "I evaluated JazzCash, EasyPaisa, Raast QR, and subscription providers against regional payout constraints. The public site and merchant sign-in are live; subscriber outcomes are not yet available." },
    ],
    logo: "/nexoas-favicon-new.png",
    nameLogo: "/nexaos-logo-new.png",
    favicon: "/nexoas-favicon-new.png",
    liveUrl: "https://www.nexoas.com/",
    githubUrl: "https://github.com/SalmanRamzan/nexoas",
    overview: {
      problem:
        "Pakistani SMB merchants are locked out of modern commerce tooling — global platforms ignore local payment rails, tax rules, and the realities of running a store on a thin margin. Nexoas gives them a storefront that feels native, not bolted on.",
      audience:
        "Local retailers, boutique brands, and wholesalers who need a multi-store backend without enterprise pricing or engineering overhead.",
    },
    tech: [
      "Next.js App Router",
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
          "Paddle was selected after evaluating regional payout and billing constraints.",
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
        "Subscription provider selected against regional payout constraints",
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
    screenshots: [
      { src: "/project-shots/nexoas/home.png", title: "Nexoas storefront platform", description: "The current public landing page for merchants." },
      { src: "/project-shots/nexoas/login.png", title: "Merchant sign-in", description: "The store dashboard sign-in experience." },
      { src: "/project-shots/nexoas/about.webp", title: "Nexoas story", description: "The live About page for merchants." },
      { src: "/project-shots/nexoas/pricing.webp", title: "Nexoas pricing", description: "The public plan comparison and launch offer." },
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
    githubUrl: "https://github.com/SalmanRamzan/cv-craft",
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
      { src: "/project-shots/cv-craft/home.png", title: "CV Craft landing page", description: "The resume builder's live preview and entry point." },
      { src: "/project-shots/cv-craft/templates.webp", title: "Resume templates", description: "The live template gallery with search and category filters." },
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
    githubUrl: "https://github.com/SalmanRamzan/ticket-karu",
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
      { src: "/project-shots/ticket-karu/home.png", title: "Ticket Karu landing page", description: "The booking platform's current public home screen." },
      { src: "/project-shots/ticket-karu/login.webp", title: "Booking account sign-in", description: "The public account screen for managing bookings and tickets." },
    ],
  },
  {
    slug: "gree-souq",
    archive: true,
    name: "Gree Souq",
    tagline:
      "Bring nature's touch to your home. Discover premium indoor plants, pots, and gardening essentials — carefully curated.",
    category: "E-commerce",
    status: "Live",
    year: "2025",
    role: "Frontend Engineer",
    accent: "#10b981",
    liveUrl: "https://greensouq-cyan.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan/greensouq",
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
      { src: "/project-shots/gree-souq/home.png", title: "Gree Souq storefront", description: "The plant store's current public landing page." },
      { src: "/project-shots/gree-souq/catalog-section.webp", title: "Featured plants", description: "The live home page's featured plant collection." },
    ],
  },
  {
    slug: "glowing-cosmetics",
    archive: true,
    name: "Glowing Cosmetics",
    tagline:
      "Elevate your fashion. Discover premium clothing that blends timeless elegance with modern comfort.",
    category: "E-commerce",
    status: "Live",
    year: "2025",
    role: "Frontend Engineer",
    accent: "#ec4899",
    liveUrl: "https://glowing-evny.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan/glowing",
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
      { src: "/project-shots/glowing-cosmetics/home.png", title: "Glowing storefront", description: "The fashion store's current public landing page." },
      { src: "/project-shots/glowing-cosmetics/product.webp", title: "Product details", description: "A live product page in the Glowing storefront." },
    ],
  },
  {
    slug: "flixnet",
    archive: true,
    name: "Flixnet",
    tagline:
      "A Netflix-inspired streaming UI built on top of the TMDB API — browse, search, and queue what to watch next.",
    category: "Clone",
    status: "Live",
    year: "2024",
    role: "Frontend Engineer",
    accent: "#dc2626",
    liveUrl: "https://flixnet-jade.vercel.app/",
    githubUrl: "https://github.com/SalmanRamzan/flixnet",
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
      { src: "/project-shots/flixnet/home.png", title: "Flixnet browsing screen", description: "A featured title in the current streaming catalog UI." },
      { src: "/project-shots/flixnet/movie.webp", title: "Film details", description: "A public movie detail page in the streaming catalog." },
      { src: "/project-shots/flixnet/movie-two.webp", title: "Another film detail", description: "A second title showing the film information layout." },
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
    githubUrl: "https://github.com/SalmanRamzan/one-uix",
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
      { src: "/project-shots/one-uix/home.png", title: "One UIX landing page", description: "The component library's current public home screen." },
      { src: "/project-shots/one-uix/components.webp", title: "Component library", description: "The public index of UI primitives." },
      { src: "/project-shots/one-uix/blocks.webp", title: "Reusable blocks", description: "The public library of ready-made interface sections." },
    ],
  },
  ...storefrontProjects,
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
