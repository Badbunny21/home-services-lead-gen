"use client";

import type { ServiceSlug, LocationSlug } from "@/lib/types";

/**
 * Basic call tracking — swap console.log for gtag/dataLayer/Meta Pixel later.
 */
export function trackCallClick(service: ServiceSlug, location: LocationSlug) {
  console.log("Call clicked", { service, location });
  // Example: window.gtag?.('event', 'phone_click', { service, location });
}
