---
name: geo-seo-audit
description: Audit a built website against the QorCloudOps SEO + Local SEO + GEO (AI-search visibility) checklist and produce an honest PASS/FAIL/NOT-RUN report. Use before deploy, after deploy for live-URL checks, or whenever the user asks to check SEO, GEO, AI visibility, schema, Core Web Vitals, or whether the site is ready to launch.
---

# geo-seo-audit

Gate a QorCloudOps site against the SEO/GEO checklist. Output PASS / FAIL / NOT-RUN per item.

## Technical / on-page SEO
- [ ] Unique `<title>` + meta description per page
- [ ] One `<h1>` per page; logical heading order
- [ ] `sitemap.xml` + `robots.txt` present and correct
- [ ] Internal links resolve; no orphan pages
- [ ] Canonical tags; no accidental `noindex`
- [ ] All images `next/image` + descriptive alt text

## Local SEO
- [ ] NAP (name/address/phone) consistent and machine-readable
- [ ] LocalBusiness schema present (address, geo, hours, phone)
- [ ] Locality / "near me" keywords in copy + titles
- [ ] GBP optimisation steps documented for handoff (can't edit GBP from code — output the list)
- [ ] Service+area pages exist where the vertical needs them

## GEO / AI-search visibility (the wedge)
- [ ] Pages are SSR or SSG — view-source shows real content, not empty `<div id="root">`.
      FAIL a blank-shell SPA.
- [ ] Every page opens with an extractable ~40-word direct answer
- [ ] Q&A / FAQ structure where natural; FAQPage schema valid
- [ ] E-E-A-T: named author/owner, visible dates, real business info
- [ ] Real numbers/facts (not vague filler)
- [ ] Freshness mechanism (updated dates, offers/news block)
- [ ] Bing Webmaster + Search Console sitemap submission prepared
- [ ] Third-party mention plan documented (directories, local listings)

## Performance
- [ ] Run Lighthouse; record actual CWV numbers vs SPEC.md target
- [ ] No render-blocking bloat; fonts + images optimised

## Output
A table: each item → PASS / FAIL / NOT-RUN with file:line or reason. Then a fix list of FAILs
ordered by impact. Be honest: schema-validation and Lighthouse must be ACTUALLY RUN to report
PASS; if you only read the code, mark REVIEWED-ONLY, not PASS. Update the gate section of
`current-state.md`. Only when all PASS (or explicitly accepted) is the site clear to deploy.
