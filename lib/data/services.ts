import type { ServiceDefinition } from "@/lib/types";

/**
 * Add a new service: extend ServiceSlug in types.ts, then append here.
 * Route: /[slug]/[location] is generated from this list + locations.
 */
export const SERVICES: ServiceDefinition[] = [
  {
    slug: "plumbing",
    name: "Plumbing",
    noun: "plumbing",
    emergencyLabel: "Emergency Plumbing",
    technicianLabel: "plumber",
    seoKeywords: [
      "emergency plumber los angeles",
      "plumber santa monica",
      "24/7 plumbing",
    ],
    commonProblems: [
      "Burst pipes and major leaks",
      "Clogged drains and sewer backups",
      "Water heater failures",
      "Toilet overflows and fixture leaks",
      "Gas line concerns (coordination with licensed pros)",
    ],
  },
  {
    slug: "electrical",
    name: "Electrical",
    noun: "electrical",
    emergencyLabel: "Emergency Electrical",
    technicianLabel: "electrician",
    seoKeywords: [
      "electrician near me",
      "emergency electrician los angeles",
      "24/7 electrical repair",
    ],
    commonProblems: [
      "Power outages affecting part of the home",
      "Sparking outlets or burning smells",
      "Breaker trips that won't reset",
      "Exposed wiring after water damage",
      "Emergency lighting or panel issues",
    ],
  },
  {
    slug: "hvac",
    name: "HVAC",
    noun: "HVAC",
    emergencyLabel: "Emergency HVAC Repair",
    technicianLabel: "HVAC technician",
    seoKeywords: [
      "emergency HVAC repair los angeles",
      "AC repair santa monica",
      "24/7 heating and cooling",
    ],
    commonProblems: [
      "No heat on cold nights or no AC in heat waves",
      "Strange burning or electrical smells from the unit",
      "Loud noises, leaks, or frozen coils",
      "Thermostat not responding",
      "Poor airflow or system won't start",
    ],
  },
];

export const SERVICE_BY_SLUG = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
) as Record<string, ServiceDefinition>;
