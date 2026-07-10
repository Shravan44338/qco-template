/**
 * sitemap.ts — Next.js auto-generates /sitemap.xml from this.
 *
 * Add a route entry for every public page as you build them. Claude Code should
 * extend `routes` whenever it adds a page. Submit the resulting /sitemap.xml to
 * Google Search Console AND Bing Webmaster Tools at launch.
 */

import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  // Add one entry per public page. Keep in sync with the actual routes.
  const routes: Array<{ path: string; priority: number; changeFreq: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1.0, changeFreq: "weekly" },
    // { path: "/menu", priority: 0.9, changeFreq: "weekly" },
    // { path: "/book", priority: 0.8, changeFreq: "monthly" },
    // { path: "/about", priority: 0.6, changeFreq: "monthly" },
    // { path: "/contact", priority: 0.7, changeFreq: "monthly" },
  ];

  return routes.map((r) => ({
    url: new URL(r.path, base).toString(),
    lastModified: now,
    changeFrequency: r.changeFreq,
    priority: r.priority,
  }));
}
