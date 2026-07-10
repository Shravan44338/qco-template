/**
 * site-config.ts — SINGLE SOURCE OF TRUTH for this client's business.
 *
 * Fill this ONCE per client (from the CLIENT_BUILD_PACK.md). Everything else —
 * page titles, meta tags, the sitemap, robots, and all JSON-LD schema — reads
 * from here. This is what keeps NAP (name/address/phone) identical everywhere,
 * which is a hard requirement for local SEO.
 *
 * Rule: never hardcode business facts anywhere else. Pull them from siteConfig.
 */

export type WeekHours = {
  /** "09:00" 24h format, or null if closed that day */
  opens: string | null;
  closes: string | null;
};

export interface SiteConfig {
  // --- Identity ---
  businessName: string;
  legalName?: string;
  tagline: string;
  /** One-paragraph description used as the default meta description + schema description */
  description: string;
  /** "restaurant" | "salon" | "clinic" | "store" | etc. Drives schema @type. */
  businessType: string;
  /** schema.org @type, e.g. "Restaurant", "HealthAndBeautyBusiness", "Store" */
  schemaType: string;
  establishedYear?: number;

  // --- Domain / canonical (CRITICAL: set before launch) ---
  /** Full origin, no trailing slash. e.g. "https://shriramcafe.com" */
  url: string;
  /** Default OG/share image path under /public, e.g. "/og-default.jpg" */
  defaultOgImage: string;

  // --- NAP — must be identical to Google Business Profile + directories ---
  phone: string;
  whatsapp?: string;
  email?: string;
  address: {
    street: string;
    locality: string; // area / neighbourhood
    city: string;
    region: string; // state, e.g. "Maharashtra"
    postalCode: string;
    country: string; // "IN"
    /** From Google Maps — needed for LocalBusiness geo + Maps embed */
    latitude?: number;
    longitude?: number;
    /** Google Maps place URL or embed query */
    mapsUrl?: string;
  };

  // --- Hours (used for OpeningHoursSpecification schema + UI) ---
  hours: {
    monday: WeekHours;
    tuesday: WeekHours;
    wednesday: WeekHours;
    thursday: WeekHours;
    friday: WeekHours;
    saturday: WeekHours;
    sunday: WeekHours;
  };

  // --- Languages (mr/hi/en) ---
  defaultLocale: string; // "en"
  locales: string[]; // ["en", "hi", "mr"]

  // --- Social / presence (feeds sameAs in schema — strengthens E-E-A-T) ---
  social: {
    instagram?: string;
    facebook?: string;
    googleBusiness?: string; // GBP/Maps link
  };

  // --- Area served (local SEO) ---
  areasServed: string[];

  // --- Price range for LocalBusiness schema, e.g. "₹₹" ---
  priceRange?: string;

  // --- Aggregate rating (ONLY if real — never fabricate) ---
  rating?: {
    value: number; // 4.9
    count: number; // 312
  };
}

/**
 * EXAMPLE values below are placeholders. Replace every field per client.
 * Anything you don't have yet → leave a clear TODO; do not invent.
 */
export const siteConfig: SiteConfig = {
  businessName: "TODO Business Name",
  tagline: "TODO short tagline",
  description:
    "TODO: one real paragraph describing the business, its specialities, and locality. Used as default meta description and schema description.",
  businessType: "restaurant",
  schemaType: "Restaurant",
  establishedYear: undefined,

  url: "https://example.com", // TODO: real domain before launch
  defaultOgImage: "/og-default.jpg",

  phone: "+91 00000 00000", // TODO
  whatsapp: "+91 00000 00000",
  email: undefined,
  address: {
    street: "TODO",
    locality: "TODO",
    city: "TODO",
    region: "Maharashtra",
    postalCode: "TODO",
    country: "IN",
    latitude: undefined,
    longitude: undefined,
    mapsUrl: undefined,
  },

  hours: {
    monday: { opens: "09:00", closes: "22:00" },
    tuesday: { opens: "09:00", closes: "22:00" },
    wednesday: { opens: "09:00", closes: "22:00" },
    thursday: { opens: "09:00", closes: "22:00" },
    friday: { opens: "09:00", closes: "22:00" },
    saturday: { opens: "09:00", closes: "22:00" },
    sunday: { opens: "09:00", closes: "22:00" },
  },

  defaultLocale: "en",
  locales: ["en", "hi", "mr"],

  social: {
    instagram: undefined,
    facebook: undefined,
    googleBusiness: undefined,
  },

  areasServed: ["TODO locality", "TODO nearby area"],

  priceRange: "₹₹",

  rating: undefined, // set ONLY when you have real review data
};
