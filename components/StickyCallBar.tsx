"use client";

import type { ServiceSlug, LocationSlug } from "@/lib/types";
import { TEL_DISPLAY, TEL_HREF } from "@/lib/phone";
import { trackCallClick } from "@/lib/trackCallClick";

type Props = {
  service: ServiceSlug;
  location: LocationSlug;
};

/**
 * Persistent CTA: bottom on mobile (thumb reach), top on desktop (visibility).
 */
export function StickyCallBar({ service, location }: Props) {
  return (
    <>
      {/* Mobile: fixed bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-teal-700 bg-slate-900 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.3)] md:hidden">
        <a
          href={TEL_HREF}
          className="flex w-full items-center justify-center rounded-lg bg-orange-600 py-3 text-center text-base font-bold text-white active:bg-orange-700"
          onClick={() => trackCallClick(service, location)}
        >
          Call Now – Technician Available · {TEL_DISPLAY}
        </a>
      </div>
      {/* Desktop: sticky top */}
      <div className="sticky top-0 z-50 hidden border-b border-teal-800 bg-slate-900/95 backdrop-blur md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
          <p className="text-sm font-medium text-slate-200">
            Call Now – Technician Available
          </p>
          <a
            href={TEL_HREF}
            className="rounded-lg bg-orange-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-orange-700"
            onClick={() => trackCallClick(service, location)}
          >
            {TEL_DISPLAY}
          </a>
        </div>
      </div>
    </>
  );
}
