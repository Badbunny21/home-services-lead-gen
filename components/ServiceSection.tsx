import { CheckCircle2, Phone } from "lucide-react";
import type { ServiceDefinition, LocationDefinition } from "@/lib/types";
import { CallLink } from "./CallLink";
import { TEL_DISPLAY } from "@/lib/phone";

type Props = {
  service: ServiceDefinition;
  location: LocationDefinition;
};

export function ServiceSection({ service, location }: Props) {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          {/* Problems list */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
              Common Emergencies
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              What we handle in {location.name}
            </h2>
            <ul className="mt-6 space-y-3">
              {service.commonProblems.map((problem) => (
                <li key={problem} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-500" />
                  <span className="text-slate-700">{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Call card */}
          <div className="flex flex-col justify-center">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100">
                <Phone className="h-7 w-7 text-orange-600" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                Speak to a dispatcher now
              </h3>
              <p className="mt-2 text-slate-600">
                We connect you with a licensed {service.technicianLabel} in{" "}
                {location.areaDescriptor}. No waiting on hold.
              </p>
              <CallLink
                service={service.slug}
                location={location.slug}
                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-bold text-white transition hover:bg-orange-500"
              >
                <Phone className="h-4 w-4" />
                {TEL_DISPLAY}
              </CallLink>
              <p className="mt-3 text-center text-xs text-slate-500">
                Free dispatch · Licensed & insured pros
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
