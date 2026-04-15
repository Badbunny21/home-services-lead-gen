/**
 * Core types for scalable service × location routing.
 * Add new services/locations in lib/data — routes follow automatically.
 */

export type ServiceSlug = "plumbing" | "electrical" | "hvac";

export type LocationSlug = "los-angeles" | "santa-monica" | "inglewood";

export interface ServiceDefinition {
  slug: ServiceSlug;
  /** Display name for copy (e.g. "Plumbing") */
  name: string;
  /** Lowercase noun for sentences (e.g. "plumbing") */
  noun: string;
  /** "Emergency Plumbing" style */
  emergencyLabel: string;
  /** Technician label */
  technicianLabel: string;
  /** SEO keyword phrases woven into body copy */
  seoKeywords: string[];
  commonProblems: string[];
}

export interface LocationDefinition {
  slug: LocationSlug;
  /** Display name (e.g. "Los Angeles") */
  name: string;
  /** Short area descriptor for hero/subcopy */
  areaDescriptor: string;
  /** Landmarks and local hooks for trust + local SEO */
  landmarks: string[];
}
