/**
 * FaqSchema.tsx — FAQPage JSON-LD. Use on any page with a Q&A block.
 * FAQ schema is a major GEO lever: AI engines lift these Q&A pairs directly.
 * Pass REAL questions/answers (from CONTENT_RAW) — never invented filler.
 */

import { JsonLd } from "./JsonLd";

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSchema({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <JsonLd data={data} />;
}
