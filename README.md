# QorCloudOps — Site Template (SEO/GEO foundation)

The reusable Next.js 14 starter every client site is cloned from. **Layer 1 technical SEO is
baked in** so Claude Code verifies it instead of rebuilding it per client.

## What's already done for you (don't rebuild — verify)

- **SSR/SSG by default** — App Router server components render real HTML (not a blank SPA shell).
- **`/sitemap.xml`** — generated from `app/sitemap.ts`. Add a line per page as you build.
- **`/robots.txt`** — generated from `app/robots.ts`. Allows AI crawlers (the GEO play),
  disallows `/admin`, `/api`, `/auth`.
- **Per-page metadata** — `lib/seo.ts` `buildMetadata()` gives every page a unique title, meta
  description, canonical URL, and OG/Twitter cards.
- **LocalBusiness schema sitewide** — `components/seo/LocalBusinessSchema.tsx`, rendered in the
  root layout, built entirely from `lib/site-config.ts`.
- **FAQ + Breadcrumb schema components** — drop onto pages that need them.
- **Core Web Vitals defaults** — self-hosted `next/font` (no layout shift), image optimization
  (AVIF/WebP), long-cache headers, reduced-motion baseline.

## The one file you fill per client

**`lib/site-config.ts`** is the single source of truth. Fill it from `CLIENT_BUILD_PACK.md` and
NAP, hours, geo, schema, sitemap, and titles all flow from it — keeping local-SEO data identical
everywhere. Never hardcode business facts elsewhere; read from `siteConfig`.

## The SEO pattern every page must follow (see `app/page.tsx`)

1. `export const metadata = buildMetadata({ title, description, path })`
2. Open with an extractable ~40-word factual answer (the GEO lever AI engines lift)
3. Attach page-appropriate schema (FAQ / Breadcrumb / Product as relevant)

## Per-client setup

```bash
# 1. clone the template into a new client repo
cp -r qco-site-template my-client && cd my-client
# 2. install
npm install
# 3. fill lib/site-config.ts from the Build Pack, set the real domain
# 4. run
npm run dev
# 5. build with Claude Code (the new-client-site skill fires automatically)
claude
```

## Built-in Claude Code skills (`.claude/skills/`)

- **new-client-site** — scaffolds the site from the Build Pack through UI + content wiring.
- **geo-seo-audit** — the pre-deploy gate: PASS/FAIL/NOT-RUN on the full SEO/GEO checklist.

Both load automatically in a Claude Code session in this repo.

## Verify the foundation works

```bash
npm install
npm run build        # must pass clean
npm run dev
# then check:
#  - view-source on / shows real HTML content (not empty <div>)
#  - /sitemap.xml renders
#  - /robots.txt renders
#  - page source contains the LocalBusiness JSON-LD <script>
```

## What is NOT in here (by design)

- Visual design — comes from v0 per client, layered on top.
- Backend (Supabase, auth, forms) — Phase 5, wired by Claude Code.
- Local SEO off-site work (GBP, citations, reviews) — that's the Care project, not code.
