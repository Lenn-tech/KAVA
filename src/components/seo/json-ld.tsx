import {
  serializeJsonLd,
  type JsonLdGraph,
} from "@/lib/structured-data";

/** Renders safely serialized JSON-LD without changing the visible UI. */
export function JsonLd({ data }: { data: JsonLdGraph }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
