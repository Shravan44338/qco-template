# CLAUDE.md (TEMPLATE)

> Upload to each Project 2, and place in the client repo root. Claude Code reads this on every
> turn — keep it UNDER 200 lines (it costs quota each turn). Deep detail goes in SPEC.md.

```markdown
# CLAUDE.md

## Project
[2-3 sentences: what this is, who it is for, what stage it is in.]
Example: This is a restaurant website for Shri Ram Cafe in Varangaon, Maharashtra.
It is a Next.js 14 app with a public-facing site and an admin panel for bookings and menu.
Current phase: Phase 5 — backend implementation.

## Stack
- Next.js 14 App Router · TypeScript strict
- Tailwind CSS · shadcn/ui
- Supabase (PostgreSQL + Auth + Storage)
- Zod (validation) · Vitest (unit) · Playwright (E2E)

## Rules — follow without exception
1. TypeScript strict: NEVER use 'any'. Define proper interfaces.
2. Server components by default. Add 'use client' only for:
   - useState, useEffect, useRef, or other React hooks
   - Event listeners (onClick, onChange) attached on the client
   - Browser-only APIs (window, document, navigator)
3. Supabase: every query must handle errors:
   const { data, error } = await supabase.from(...).select();
   if (error) throw new Error(error.message);
4. API routes: validate all inputs with Zod before processing
5. API routes: verify auth session before touching any data
6. Forms: loading state + error state + success state — all three, always
7. Images: next/image only, always include alt text
8. Lists: always paginate — never fetch all rows (.range(0, 19))
9. No console.log in production code — remove before committing

## SEO/GEO rules (your differentiator — never skip)
- Every page: unique <title>, meta description, ONE <h1>, logical heading order
- Add LocalBusiness + page-appropriate schema (FAQPage/Product/Menu)
- Every page opens with an extractable ~40-word direct answer
- Pages must be SSR/SSG — never a blank SPA shell
- Real content only — never invent menu items, prices, reviews, or local facts.
  Missing fact → insert // CONTENT-GAP: <what> and log it in current-state.md

## Never do these
- Never commit .env or .env.local (check .gitignore before every commit)
- Never use SUPABASE_SERVICE_ROLE_KEY in client-side code
- Never use inline styles — Tailwind classes only
- Never leave TODO without a tracking note: // TODO(P5):
- Never use dangerouslySetInnerHTML without sanitizing input first

## Honesty rule
Separate what you EXECUTED (ran build/tests) from what you only REVIEWED by reading.
Never report reviewed-only work as verified or tested.

## File naming
Components: PascalCase.tsx | Hooks: usePascalCase.ts
Utils: camelCase.ts | Types: index.ts | API: route.ts

## Git
Format: type(scope): description
Types: feat fix chore docs style refactor test
Example: feat(bookings): add table booking form with Supabase backend

## Continuity
Start every session: read current-state.md, state where we are + next 3 actions.
End every session: update current-state.md.

## Testing
New util function → Vitest test in __tests__/
New API route → test happy path + error cases
New user flow → Playwright E2E test

## Read SPEC.md for: DB schema, API routes, feature list, env vars, deployment, SEO criteria
```
