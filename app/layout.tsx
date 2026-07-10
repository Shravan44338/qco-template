/**
 * layout.tsx — root layout.
 *
 * Bakes in three Layer-1 SEO/perf defaults every client inherits:
 *  1. metadataBase + default Metadata (canonical, OG, Twitter) via buildMetadata()
 *  2. next/font self-hosting → zero layout shift, no render-blocking font request (good CLS/LCP)
 *  3. sitewide LocalBusiness JSON-LD (consistent NAP on every page)
 *
 * The <html lang> is set from siteConfig.defaultLocale. When you add the mr/hi/en
 * routing layer, switch lang per locale.
 */

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import "./globals.css";

// Self-hosted, display:swap → avoids invisible-text flash and layout shift.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

// metadataBase makes all relative canonical/OG URLs absolute and correct.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...buildMetadata(),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={siteConfig.defaultLocale} className={inter.variable}>
      <body className="font-sans antialiased">
        {/* Sitewide structured data — local SEO + GEO foundation */}
        <LocalBusinessSchema />
        {children}
      </body>
    </html>
  );
}
