/**
 * seo.ts — builds per-page Next.js Metadata from siteConfig.
 *
 * Use buildMetadata() in every page's `export const metadata` (or generateMetadata).
 * Guarantees: unique title + description, canonical URL, Open Graph + Twitter cards,
 * and a sane default OG image — the Layer 2 on-page basics, applied consistently.
 */

import type { Metadata } from "next";
import { siteConfig } from "./site-config";

interface PageSeo {
  /** Page-specific title (without the business name — it's appended). */
  title?: string;
  /** Page-specific description; falls back to the site description. */
  description?: string;
  /** Path for canonical + OG url, e.g. "/menu". Default "/". */
  path?: string;
  /** Override OG image for this page. */
  ogImage?: string;
  /** Set true on pages that should not be indexed (e.g. /thank-you). */
  noindex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  ogImage,
  noindex = false,
}: PageSeo = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.businessName}`
    : `${siteConfig.businessName} — ${siteConfig.tagline}`;

  const desc = description ?? siteConfig.description;
  const canonical = new URL(path, siteConfig.url).toString();
  const image = ogImage ?? siteConfig.defaultOgImage;

  return {
    title: fullTitle,
    description: desc,
    alternates: { canonical },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      title: fullTitle,
      description: desc,
      url: canonical,
      siteName: siteConfig.businessName,
      locale: siteConfig.defaultLocale,
      images: [{ url: new URL(image, siteConfig.url).toString() }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [new URL(image, siteConfig.url).toString()],
    },
  };
}
