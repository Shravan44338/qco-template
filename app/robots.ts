/**
 * robots.ts — Next.js auto-generates /robots.txt from this.
 *
 * Default: allow all crawlers, disallow admin + api, point to the sitemap.
 * Crucially, this does NOT block AI crawlers (GPTBot, etc.) — for a local
 * business you WANT to be cited in AI answers (that's the GEO play), so we
 * leave them allowed. Only disallow private areas.
 */

import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api", "/auth"],
      },
    ],
    sitemap: new URL("/sitemap.xml", siteConfig.url).toString(),
    host: siteConfig.url,
  };
}
