/**
 * BreadcrumbSchema.tsx — BreadcrumbList JSON-LD for inner pages.
 * Helps search engines understand site structure and shows breadcrumb rich results.
 */

import { JsonLd } from "./JsonLd";
import { siteConfig } from "@/lib/site-config";

export interface Crumb {
  name: string;
  /** path relative to root, e.g. "/menu" */
  path: string;
}

export function BreadcrumbSchema({ crumbs }: { crumbs: Crumb[] }) {
  if (!crumbs.length) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: new URL(crumb.path, siteConfig.url).toString(),
    })),
  };

  return <JsonLd data={data} />;
}
