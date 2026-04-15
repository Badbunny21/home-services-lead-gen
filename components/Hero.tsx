import { Phone, Clock, ShieldCheck, Zap } from "lucide-react";
import type { ServiceDefinition, LocationDefinition } from "@/lib/types";
import { CallLink } from "./CallLink";
import { TEL_DISPLAY } from "@/lib/phone";

type Props = {
  service: ServiceDefinition;
  location: LocationDefinition;
};

export function Hero({ service, location }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 px-4 py-20 text-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl">
        {/* Live badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-4 py-1.5 text-sm font-semibold text-orange-300 ring-1 ring-orange-400/30">
          <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
          Technicians Available Now
        </div>

        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {service.emergencyLabel}
          <br />
          <span className="text-teal-400">in {location.name}</span>
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
          Fast, licensed {service.technicianLabel}s serving{" "}
          {location.areaDescriptor}. One call connects you with a live
          dispatcher—no hold times, no online forms.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <CallLink
            service={service.slug}
            location={location.slug}
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-orange-600 px-8 py-4 text-lg font-bold text-white shadow-2xl shadow-orange-900/50 transition-all hover:bg-orange-500 active:scale-95"
            aria-label={`Call now for emergency ${service.noun} in ${location.name}`}
          >
            <Phone className="h-5 w-5" />
            Call Now — {TEL_DISPLAY}
          </CallLink>
          <p className="text-sm text-slate-400">Free dispatch · Available 24/7</p>
        </div>

        {/* Trust badges */}
        <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
          {[
            { icon: ShieldCheck, label: "Licensed & Insured" },
            { icon: Clock, label: "24/7 Available" },
            { icon: Zap, label: "Fast Dispatch" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/20 text-teal-400">
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-slate-300">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
