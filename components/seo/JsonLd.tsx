/**
 * JsonLd.tsx — injects a JSON-LD <script> into the page <head>.
 * Server component. Pass any schema.org object as `data`.
 */

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be raw; this is safe because `data` is our own structured object.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
