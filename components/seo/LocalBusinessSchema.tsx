/**
 * LocalBusinessSchema.tsx — the core local-SEO + GEO schema.
 *
 * Rendered once sitewide (in the root layout). Builds a schema.org LocalBusiness
 * (subtype from siteConfig.schemaType) entirely from siteConfig, so NAP, hours,
 * geo, and rating are guaranteed consistent with everything else on the site.
 */

import { JsonLd } from "./JsonLd";
import { siteConfig } from "@/lib/site-config";

const DAY_MAP: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

export function LocalBusinessSchema() {
  const c = siteConfig;

  const openingHours = Object.entries(c.hours)
    .filter(([, h]) => h.opens && h.closes)
    .map(([day, h]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_MAP[day],
      opens: h.opens,
      closes: h.closes,
    }));

  const sameAs = [
    c.social.instagram,
    c.social.facebook,
    c.social.googleBusiness,
  ].filter(Boolean);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": c.schemaType || "LocalBusiness",
    name: c.businessName,
    description: c.description,
    url: c.url,
    telephone: c.phone,
    ...(c.email ? { email: c.email } : {}),
    ...(c.priceRange ? { priceRange: c.priceRange } : {}),
    ...(c.establishedYear ? { foundingDate: String(c.establishedYear) } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address.street,
      addressLocality: c.address.city,
      addressRegion: c.address.region,
      postalCode: c.address.postalCode,
      addressCountry: c.address.country,
    },
    ...(c.address.latitude && c.address.longitude
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: c.address.latitude,
            longitude: c.address.longitude,
          },
        }
      : {}),
    ...(openingHours.length ? { openingHoursSpecification: openingHours } : {}),
    ...(c.areasServed.length ? { areaServed: c.areasServed } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    image: new URL(c.defaultOgImage, c.url).toString(),
    // AggregateRating ONLY when real data exists — never fabricate.
    ...(c.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: c.rating.value,
            reviewCount: c.rating.count,
          },
        }
      : {}),
  };

  return <JsonLd data={data} />;
}
