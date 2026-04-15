import type { ServiceDefinition, LocationDefinition } from "@/lib/types";

type Props = {
  service: ServiceDefinition;
  location: LocationDefinition;
};

export function FAQSection({ service, location }: Props) {
  const faqs = [
    {
      q: `How fast can a ${service.technicianLabel} arrive in ${location.name}?`,
      a: `Response times vary by availability, but our dispatchers prioritize emergencies. Most calls in ${location.areaDescriptor} are routed within minutes—call now and we'll give you an accurate ETA.`,
    },
    {
      q: `Are your ${service.technicianLabel}s licensed and insured in California?`,
      a: `Yes. Every technician we dispatch is fully licensed and insured to work in California. We don't send unvetted contractors.`,
    },
    {
      q: `Do you charge extra for nights, weekends, or holidays?`,
      a: `Emergency ${service.noun} always has after-hours rates. Our dispatcher will give you a clear quote before any work begins—no surprise invoices.`,
    },
    {
      q: `What areas near ${location.name} do you cover?`,
      a: `We serve all of ${location.areaDescriptor}, including ${location.landmarks.join(", ")}. Call us and we'll confirm coverage for your exact address.`,
    },
    {
      q: `What should I do while waiting for the ${service.technicianLabel}?`,
      a: `Our dispatcher will walk you through any immediate safety steps. For ${service.noun} emergencies, follow their guidance to minimize damage or risk until the technician arrives.`,
    },
  ];

  return (
    <section className="bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
          FAQs
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Common questions about {service.emergencyLabel} in {location.name}
        </h2>

        <div className="mt-10 space-y-6">
          {faqs.map(({ q, a }) => (
            <div
              key={q}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="font-semibold text-slate-900">{q}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
