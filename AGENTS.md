# AGENTS.md — Personal Portfolio Build Spec

Build a personal portfolio web app with the following stack and constraints (with very polished, aesthetic, premium, pixel perfect and ultra-modern UI):

## STACK
- Next.js App Router, JavaScript only (no TypeScript)
- Tailwind CSS v4
- shadcn/ui for base primitives
- Framer Motion for scroll/entrance animations
- Zustand ONLY for tiny client UI state (mobile nav open state)
- Zod ONLY for contact form validation
- No database, no Supabase, no backend APIs — all content is static,
  stored in JS/JSON data files under /data
- Contact form submits via Resend API (or Formspree) — implement as a
  single Next.js Route Handler at /app/api/contact/route.js
- Deploy target: Vercel

## ARCHITECTURE RULES
- All project/skill/timeline content lives in /data/*.js as exported
  arrays/objects — components import from there, never hardcode content
  inline in JSX
- Every component is a "black box": props and callbacks only, no
  component reaches into another's internals
- Shared UI (ProjectCard, TechBadge, SectionHeading, AnimatedSection)
  must be used across multiple pages — no duplicate one-off markup
- Use route groups: (marketing) for all public pages
- Dynamic route /projects/[slug]/page.js renders from a single
  ProjectDetail template driven by data, not separate files per project
- Mobile-first, fully responsive, dark mode via next-themes

## PAGES & SECTIONS

### 1. Home (/)
- Hero (name, tagline, CTA buttons)
- About snapshot (short bio + link to /about)
- Featured projects (3 ProjectCards: Nexoas, Ticket Booking App, CV Craft)
- Tech stack strip
- CTA banner to /contact

### 2. Projects (/projects)
- Header
- Optional filter tabs
- ProjectGrid of all projects

### 3. Project Detail (/projects/[slug]) — single dynamic template
- Hero (name, tagline, status badge, live/github links)
- Overview (problem + audience)
- Tech stack badges
- Key features grid
- Screenshots/architecture section
- Challenges & key decisions
- Prev/next project nav

### 4. About (/about)
- Intro + photo
- Journey timeline (Computer Engineering → B.Ed/M.Ed → SaaS founder)
- Skills by category
- Beyond code (optional)

### 5. Contact (/contact)
- Header
- Zod-validated contact form (name, email, message)
- Direct contact links (email, GitHub, LinkedIn)
- Availability note

## DATA TO SEED
Create /data/projects.js with 3 entries:
1. Nexoas — multi-tenant SaaS e-commerce platform for Pakistani SMB
   merchants. Stack: Next.js, Supabase, Tailwind, Zustand, Cloudflare R2.
   Status: In Development. Highlights: 38-migration schema, per-store
   theming with CSS custom properties, repository pattern architecture,
   Paddle billing integration.
2. Ticket Booking App — [ask me for specifics or use placeholder: event/
   travel ticket booking platform with seat selection and payments]
3. CV Craft — resume builder app. Stack: Next.js, Supabase, Zod,
   Cloudflare R2. Highlights: JSONB-based resume schema, live preview,
   PDF export.

## FOLDER STRUCTURE
```
components/
  ui/                    # shadcn primitives (button, badge, card, input, etc.)
  layout/
    Navbar.js
    Footer.js
    MobileMenu.js
    PageContainer.js
  sections/
    Hero.js             # variant prop: "home" | "about" | "project"
    CTABanner.js
  projects/
    ProjectCard.js       # used on Home + Projects grid
    ProjectGrid.js
    ProjectFilterTabs.js
    TechBadge.js
    FeatureGrid.js
    StatusBadge.js        # "Live" / "In Development"
  about/
    Timeline.js
    SkillCategory.js
  contact/
    ContactForm.js
  shared/
    AnimatedSection.js   # Framer Motion wrapper (fade/slide on scroll)
    SectionHeading.js
```

## BUILD ORDER
Start by scaffolding the folder structure and /data files first, then
build layout components, then pages top-down starting with Home.
