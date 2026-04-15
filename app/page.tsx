import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Clock,
  ShieldCheck,
  Zap,
  Droplets,
  Plug,
  Wind,
  ArrowRight,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { StickyCallBar } from "@/components/StickyCallBar";
import { CallLink } from "@/components/CallLink";
import { SiteFooter } from "@/components/SiteFooter";
import { SERVICES } from "@/lib/data/services";
import { LOCATIONS } from "@/lib/data/locations";
import { TEL_DISPLAY } from "@/lib/phone";

export const metadata: Metadata = {
  title: "24/7 Emergency Plumbing, Electrical & HVAC | Los Angeles",
  description:
    "Call for emergency plumbing, electrical, and HVAC in Los Angeles, Santa Monica, and Inglewood. Licensed technicians available 24/7.",
};

const TRACK_SERVICE = "plumbing";
const TRACK_LOCATION = "los-angeles";

const SERVICE_ICONS = {
  plumbing: Droplets,
  electrical: Plug,
  hvac: Wind,
};

const STATS = [
  { value: "24/7", label: "Always available" },
  { value: "3", label: "Services covered" },
  { value: "3+", label: "Cities served" },
  { value: "1 call", label: "Gets you help" },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Call our number",
    desc: "Reach a live dispatcher instantly — no automated menus, no hold music.",
  },
  {
    step: "2",
    title: "Describe the problem",
    desc: "Tell us what's happening and your address. We'll get the details fast.",
  },
  {
    step: "3",
    title: "We dispatch a pro",
    desc: "The nearest available licensed technician heads to you right away.",
  },
];

export default function HomePage() {
  return (
    <>
      <StickyCallBar service={TRACK_SERVICE} location={TRACK_LOCATION} />

      <main className="pb-24 md:pb-0">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 px-4 py-24 text-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-4 py-1.5 text-sm font-semibold text-orange-300 ring-1 ring-orange-400/30">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
              Technicians Available Now · Los Angeles
            </div>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              Emergency Home Services
              <br />
              <span className="text-teal-400">One Call Away</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-slate-300">
              Plumbing, electrical, and HVAC when every minute counts. Licensed
              &amp; insured technicians across Los Angeles. One number — fast
              dispatch.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <CallLink
                service={TRACK_SERVICE}
                location={TRACK_LOCATION}
                className="inline-flex items-center gap-3 rounded-2xl bg-orange-600 px-10 py-5 text-xl font-bold text-white shadow-2xl shadow-orange-900/50 transition-all hover:bg-orange-500 active:scale-95"
              >
                <Phone className="h-6 w-6" />
                Call Now — {TEL_DISPLAY}
              </CallLink>
              <p className="text-sm text-slate-400">
                Free dispatch · No hold times
              </p>
            </div>

            {/* Trust strip */}
            <div className="mx-auto mt-14 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-10">
              {[
                { icon: ShieldCheck, label: "Licensed & Insured" },
                { icon: Clock, label: "24/7 Availability" },
                { icon: Zap, label: "Fast Dispatch" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-500/20">
                    <Icon className="h-5 w-5 text-teal-400" />
                  </div>
                  <p className="text-sm font-medium text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="border-b border-slate-100 bg-white px-4 py-10">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl font-extrabold text-teal-700">{value}</p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Services ── */}
        <section className="px-4 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
                What We Cover
              </p>
              <h2 className="mt-2 text-4xl font-bold text-slate-900">
                Emergency services we dispatch
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-500">
                One number routes you to the right specialist — fast.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {SERVICES.map((s) => {
                const Icon =
                  SERVICE_ICONS[s.slug as keyof typeof SERVICE_ICONS];
                return (
                  <div
                    key={s.slug}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition group-hover:bg-teal-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-slate-900">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      {s.emergencyLabel} — urgent repairs and diagnostics.
                    </p>
                    <ul className="mt-4 space-y-1">
                      {s.commonProblems.slice(0, 3).map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-teal-500" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section className="bg-slate-50 px-4 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
                How It Works
              </p>
              <h2 className="mt-2 text-4xl font-bold text-slate-900">
                Help in 3 simple steps
              </h2>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {HOW_IT_WORKS.map(({ step, title, desc }) => (
                <div key={step} className="flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-2xl font-extrabold text-white shadow-lg">
                    {step}
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <CallLink
                service={TRACK_SERVICE}
                location={TRACK_LOCATION}
                className="inline-flex items-center gap-3 rounded-2xl bg-orange-600 px-8 py-4 text-lg font-bold text-white shadow-xl transition-all hover:bg-orange-500"
              >
                <Phone className="h-5 w-5" />
                Call Now — {TEL_DISPLAY}
              </CallLink>
            </div>
          </div>
        </section>

        {/* ── Locations ── */}
        <section className="px-4 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
                Service Areas
              </p>
              <h2 className="mt-2 text-4xl font-bold text-slate-900">
                Find your city
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-500">
                Localized pages with dispatch messaging, FAQs, and local
                landmarks for faster routing.
              </p>
            </div>

            <div className="mt-12 space-y-10">
              {SERVICES.map((service) => {
                const Icon =
                  SERVICE_ICONS[service.slug as keyof typeof SERVICE_ICONS];
                return (
                  <div key={service.slug}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50">
                        <Icon className="h-5 w-5 text-teal-600" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {service.emergencyLabel}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {LOCATIONS.map((loc) => (
                        <Link
                          key={loc.slug}
                          href={`/${service.slug}/${loc.slug}`}
                          className="group inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-5 py-2 text-sm font-semibold text-teal-800 transition hover:border-teal-500 hover:bg-teal-50"
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          {loc.name}
                          <ArrowRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Why Call ── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-orange-600 to-orange-500 px-4 py-20 text-white">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10" />

          <div className="relative mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-100">
              Why call instead of a form?
            </p>
            <h2 className="mt-3 text-4xl font-extrabold">
              Emergencies need a human, not a web form
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-orange-100">
              A live dispatcher can route the next available technician in
              seconds. Online forms sit in queues. When you have a burst pipe,
              sparking outlet, or AC failure — every minute matters.
            </p>
            <CallLink
              service={TRACK_SERVICE}
              location={TRACK_LOCATION}
              className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-lg font-bold text-orange-600 shadow-xl transition-all hover:bg-orange-50 active:scale-95"
            >
              <Phone className="h-5 w-5" />
              Call {TEL_DISPLAY}
              <ArrowRight className="h-5 w-5" />
            </CallLink>
            <p className="mt-4 text-sm text-orange-100">
              Free dispatch · 24/7 · Licensed pros
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
