import { Phone, ArrowRight } from "lucide-react";
import type { ServiceDefinition, LocationDefinition } from "@/lib/types";
import { CallLink } from "./CallLink";
import { TEL_DISPLAY } from "@/lib/phone";

type Props = {
  service: ServiceDefinition;
  location: LocationDefinition;
};

export function CTASection({ service, location }: Props) {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 to-orange-500 px-8 py-14 text-white shadow-2xl shadow-orange-200">
          {/* Background decoration */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/10" />

          <div className="relative text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-100">
              Don&apos;t wait — every minute counts
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Need a {service.technicianLabel} in {location.name}?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-orange-100">
              Call now and get connected to a live dispatcher who routes the
              nearest available {service.technicianLabel} to your address.
            </p>
            <CallLink
              service={service.slug}
              location={location.slug}
              className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-lg font-bold text-orange-600 shadow-lg transition-all hover:bg-orange-50 active:scale-95"
            >
              <Phone className="h-5 w-5" />
              {TEL_DISPLAY}
              <ArrowRight className="h-5 w-5" />
            </CallLink>
            <p className="mt-4 text-sm text-orange-100">
              Free dispatch · Licensed & insured · 24/7
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
