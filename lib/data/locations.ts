import type { LocationDefinition } from "@/lib/types";

/**
 * Add a new city: extend LocationSlug in types.ts, then append here.
 * Landmarks tie pages to real local intent (SoFi, beach, etc.).
 */
export const LOCATIONS: LocationDefinition[] = [
  {
    slug: "los-angeles",
    name: "Los Angeles",
    areaDescriptor: "Greater Los Angeles",
    landmarks: [
      "Downtown LA",
      "Hollywood",
      "major freeways for fast dispatch",
    ],
  },
  {
    slug: "santa-monica",
    name: "Santa Monica",
    areaDescriptor: "Santa Monica and the Westside",
    landmarks: [
      "Santa Monica Beach",
      "Third Street Promenade",
      "Pacific Coast Highway corridor",
    ],
  },
  {
    slug: "inglewood",
    name: "Inglewood",
    areaDescriptor: "Inglewood and the South Bay",
    landmarks: [
      "SoFi Stadium",
      "Hollywood Park",
      "LAX-adjacent routes for rapid response",
    ],
  },
];

export const LOCATION_BY_SLUG = Object.fromEntries(
  LOCATIONS.map((l) => [l.slug, l])
) as Record<string, LocationDefinition>;
