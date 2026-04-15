import { MapPin, Navigation } from "lucide-react";
import type { ServiceDefinition, LocationDefinition } from "@/lib/types";

type Props = {
  service: ServiceDefinition;
  location: LocationDefinition;
};

export function LocationSection({ service, location }: Props) {
  return (
    <section className="bg-slate-900 px-4 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/20">
            <MapPin className="h-5 w-5 text-teal-400" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            Service Area
          </p>
        </div>

        <h2 className="mt-4 text-3xl font-bold">
          {service.emergencyLabel} across {location.areaDescriptor}
        </h2>

        <p className="mt-4 max-w-2xl text-slate-300">
          Our dispatchers route licensed {service.technicianLabel}s throughout{" "}
          {location.name} and the surrounding area. We know the local streets so
          help gets to you fast.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {location.landmarks.map((landmark) => (
            <div
              key={landmark}
              className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10"
            >
              <Navigation className="h-4 w-4 flex-shrink-0 text-teal-400" />
              <span className="text-sm text-slate-200">{landmark}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
