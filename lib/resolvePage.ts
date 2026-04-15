import { notFound } from "next/navigation";
import type { ServiceDefinition, LocationDefinition, ServiceSlug, LocationSlug } from "@/lib/types";
import { SERVICES, SERVICE_BY_SLUG } from "@/lib/data/services";
import { LOCATIONS, LOCATION_BY_SLUG } from "@/lib/data/locations";

export function getServiceLocationOrNotFound(
  serviceParam: string,
  locationParam: string
): { service: ServiceDefinition; location: LocationDefinition } {
  const service = SERVICE_BY_SLUG[serviceParam];
  const location = LOCATION_BY_SLUG[locationParam];
  if (!service || !location) notFound();
  return {
    service: service as ServiceDefinition,
    location: location as LocationDefinition,
  };
}

/** Pre-render all service × location pairs at build time. */
export function getAllServiceLocationPairs(): { service: ServiceSlug; location: LocationSlug }[] {
  const pairs: { service: ServiceSlug; location: LocationSlug }[] = [];
  for (const s of SERVICES) {
    for (const l of LOCATIONS) {
      pairs.push({ service: s.slug, location: l.slug });
    }
  }
  return pairs;
}
