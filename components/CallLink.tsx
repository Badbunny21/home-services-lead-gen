"use client";

import type { ServiceSlug, LocationSlug } from "@/lib/types";
import { TEL_HREF } from "@/lib/phone";
import { trackCallClick } from "@/lib/trackCallClick";

type Props = {
  service: ServiceSlug;
  location: LocationSlug;
  className?: string;
  children: React.ReactNode;
  /** Accessible label override */
  "aria-label"?: string;
};

/**
 * Click-to-call with analytics hook — use on every primary phone CTA.
 */
export function CallLink({
  service,
  location,
  className,
  children,
  "aria-label": ariaLabel,
}: Props) {
  return (
    <a
      href={TEL_HREF}
      className={className}
      aria-label={ariaLabel ?? "Call now"}
      onClick={() => trackCallClick(service, location)}
    >
      {children}
    </a>
  );
}
