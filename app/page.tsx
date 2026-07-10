/**
 * page.tsx — placeholder homepage.
 *
 * This is intentionally minimal — the real design comes from v0 per client.
 * It exists to DEMONSTRATE the SEO pattern every page should follow:
 *   1. export page-specific metadata via buildMetadata()
 *   2. open with an extractable ~40-word answer (the GEO lever)
 *   3. attach page-appropriate schema (FAQ shown here)
 *
 * When v0 components arrive, replace the markup but KEEP this pattern.
 */

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { FaqSchema, type FaqItem } from "@/components/seo/FaqSchema";

export const metadata: Metadata = buildMetadata({
  // Home uses the default "Business — tagline" title, so no title override.
  path: "/",
});

// Real FAQ content goes here from CONTENT_RAW — placeholders for now.
const faqs: FaqItem[] = [
  // { question: "Where is TODO located?", answer: "TODO real answer." },
];

export default function HomePage() {
  return (
    <main>
      {/* Extractable ~40-word opener — first thing on the page, plain and factual.
          This is what AI engines lift. Replace with the real one from the Build Pack. */}
      <section>
        <h1>{siteConfig.businessName}</h1>
        <p>
          {/* ~40 words, answers "what is this and why visit" with real specifics. */}
          {siteConfig.description}
        </p>
      </section>

      {/* v0-generated hero / sections replace the below, keeping semantic structure. */}
      <section aria-label="placeholder">
        <p>Foundation ready. Replace this with the v0 design.</p>
      </section>

      <FaqSchema items={faqs} />
    </main>
  );
}
