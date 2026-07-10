---
name: new-client-site
description: Scaffold a new QorCloudOps client website from a CLIENT_BUILD_PACK.md and the Next.js template, through to a UI-complete, content-wired, SEO/GEO-ready build. Use when starting or resuming a client website build, when a Build Pack is present, or when the user says to scaffold, build, or set up a new client site.
---

# new-client-site

Scaffold a QorCloudOps client website from the Build Pack to a build that can enter the QA gate.

## Preconditions (check first, in order)
1. Read `CLIENT_BUILD_PACK.md`. If absent or any section says TODO/empty → STOP and tell the
   user what's missing. Do not invent content.
2. Read `SPEC.md` and `CLAUDE.md`. If absent, generate them from the Build Pack (Phase 3) first.
3. Read `current-state.md`. If present, resume from it. If absent, create it and set phase = 3.

## Workflow
**Phase 3 — Architecture (if not done):** from the Build Pack write SPEC.md (with the SEO/GEO
acceptance criteria as explicit requirements), CLAUDE.md, Supabase schema + RLS, API route map,
folder tree, `.env.example`. Migrate the schema. Commit `chore(arch): scaffold + spec`.

**Phase 4 — UI integration:** the user generates components in v0 (using the Brand Context
Prompt from the Build Pack). As components arrive, place them per the folder tree, mark
`'use client'` only where there's real interactivity, then run the UI audit (hardcoded values,
server/client correctness, responsive, a11y, TS, leftover placeholders, SEO basics). Fix all
High-severity. Commit per page.

**Phase 5 — Content + backend wiring:** wire Supabase, auth, forms, and integrations named in
the Build Pack (Maps/Places, WhatsApp, Razorpay, booking). Insert REAL copy from the Build
Pack's `CONTENT_RAW` only. Missing fact → insert `// CONTENT-GAP: <what>` and add it to
`current-state.md`. Never fabricate menu items, prices, reviews, or local facts. Wire the
mr/hi/en language layer. Small conventional commits.

**SEO/GEO (threaded through 4–5, required):** LocalBusiness + page-appropriate schema
(FAQPage/Product/Menu); every page has a unique title/meta, one H1, and an extractable ~40-word
opener; visible author/owner + dates (E-E-A-T); pages SSR/SSG (never a blank SPA shell);
generate sitemap.xml + robots.txt.

## Honesty rule
Separate what you EXECUTED (ran a build/tests) from what you only REVIEWED by reading. Never
report reviewed-only work as verified. If `npm run build` wasn't run, say so.

## Definition of done
UI complete, real content wired (or gaps logged), schema + extractable openers in place,
`npm run build` clean. Then hand to the `geo-seo-audit` skill and the QA gate. Update
`current-state.md` before ending.

## Always
- Start by reading current-state.md + Build Pack; end by updating current-state.md.
- Respect CLAUDE.md without exception. Prefer many small commits over one large one.
