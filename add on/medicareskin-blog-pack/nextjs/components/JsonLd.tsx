/**
 * Renders one JSON-LD block. Server component; adds no client JavaScript.
 *
 *   <JsonLd data={siteGraph()} />            // once, in app/layout.tsx
 *   <JsonLd data={treatmentGraph({...})} />  // on each treatment page
 *
 * "<" is escaped so text inside the data can never close the script tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
