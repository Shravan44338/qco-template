# SPEC.md — Project Specification (TEMPLATE)

> Upload to each Project 2, and copy into the client repo root. Claude Code reads this at the
> start of every session — it is the source of truth. Fill every section in Phase 3. Keep it
> updated whenever schema/features/decisions change.

```markdown
# SPEC.md — Project Specification
> Claude Code: read this file before doing anything. This is the source of truth.

## Project Overview
- Client: [Business Name] · [Industry] · [City, India]
- Project type: [New website / Web app / E-commerce / Redesign]
- Goal: [One precise sentence — what problem this solves]
- Go-live date: [DATE]
- QorCloudOps project: [Project name in Claude]

## Tech Stack (pinned versions)
- Framework: Next.js 14.2 (App Router)
- Language: TypeScript 5.x (strict mode)
- Styling: Tailwind CSS 3.4 + shadcn/ui
- Backend: Supabase (PostgreSQL 15 + Auth + Storage)
- Validation: Zod 3.x
- Testing: Vitest 1.x + Playwright 1.x
- Deployment: Ubuntu 24.04 · PM2 cluster · Nginx

## Folder Structure
app/
  (public)/     # Public-facing pages
  (admin)/      # Auth-protected admin area
  api/          # Next.js API route handlers
  auth/         # Login, signup, reset password
components/
  ui/           # shadcn/ui base components
  layout/       # Navbar, Footer, Sidebar
  [feature]/    # Feature-specific components
hooks/          # Custom React hooks (use*.ts)
lib/
  supabase/     # client.ts + server.ts
  utils.ts      # Helper functions
types/
  supabase.ts   # Auto-generated types
  index.ts      # Custom types + Zod schemas
supabase/
  migrations/   # SQL migration files

## Database Schema
### Table: [table_name]
Purpose: [What this table stores]
Columns:
  id          uuid PK NOT NULL default gen_random_uuid()
  [col]       [type] [nullable] [default]
  created_at  timestamptz NOT NULL default now()
  updated_at  timestamptz NOT NULL default now()
Foreign keys: [col] references [table](id) ON DELETE [CASCADE|RESTRICT]
Indexes: [column names and reason]
RLS:
  SELECT: [who can read]
  INSERT: [who can create]
  UPDATE: [who can edit]
  DELETE: [who can delete]

## API Routes
| Route | Method | Auth | Description |
|-------|--------|------|-------------|
| app/api/health/route.ts | GET | Public | Health check + DB ping |
| app/api/[...]/route.ts | ... | ... | ... |

## MVP Feature List
1. [Feature name] — [X hours]
Total MVP: [X hours]

## Environment Variables (names only — values in .env, never in git)
NEXT_PUBLIC_SUPABASE_URL        # Supabase Project Settings > API
NEXT_PUBLIC_SUPABASE_ANON_KEY   # Supabase Project Settings > API
SUPABASE_SERVICE_ROLE_KEY       # SERVER ONLY — never NEXT_PUBLIC_
[OTHER_VARS]                    # [source and purpose]

## Third-Party Integrations
[Supabase, Razorpay, Resend, Google Maps/Places, WhatsApp — what each is for]

## Coding Conventions
- TypeScript strict — never 'any'
- Server components by default
- Zod validation on all API inputs
- Auth check before all data operations
- Conventional commits: feat:, fix:, chore:

## Deployment
Server: [IP] · Ubuntu 24.04 · Domain: [domain.com]
Process: PM2 cluster (2 instances) · Nginx proxy to :3000
CI/CD: GitHub Actions on push to main
SSL: Let's Encrypt (certbot auto-renew)

## Business Rules
[Any domain-specific logic — booking limits, opening hours, pricing rules, etc.]

## SEO/GEO Acceptance Criteria   ← ADD THIS (your differentiator)
- Core Web Vitals target: [LCP < 2.5s, CLS < 0.1, INP < 200ms]
- Rendering: SSR or SSG only — no blank-shell SPA
- Schema required: LocalBusiness on every page + [FAQPage / Product / Menu]
- Every page: unique title + meta + one H1 + extractable ~40-word opener
- sitemap.xml + robots.txt generated; submit to GSC + Bing at launch
- E-E-A-T: named author/owner, visible dates, real NAP
```
