import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { StickyCallBar } from "@/components/StickyCallBar";
import { ServiceSection } from "@/components/ServiceSection";
import { LocationSection } from "@/components/LocationSection";
import { CTASection } from "@/components/CTASection";
import { FAQSection } from "@/components/FAQSection";
import { SiteFooter } from "@/components/SiteFooter";
import {
  getAllServiceLocationPairs,
  getServiceLocationOrNotFound,
} from "@/lib/resolvePage";

type Props = {
  params: { service: string; location: string };
};

export function generateStaticParams() {
  return getAllServiceLocationPairs().map(({ service, location }) => ({
    service,
    location,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const { service, location } = getServiceLocationOrNotFound(
    params.service,
    params.location
  );

  const title = `Emergency ${service.name} in ${location.name} | 24/7 Available`;
  const description = `Call now for fast ${service.noun} in ${location.name}. Licensed technicians available 24/7.`;

  return {
    title,
    description,
    openGraph: { title, description },
    alternates: {
      canonical: `/${service.slug}/${location.slug}`,
    },
  };
}

export default function ServiceLocationPage({ params }: Props) {
  const { service, location } = getServiceLocationOrNotFound(
    params.service,
    params.location
  );

  return (
    <>
      <StickyCallBar service={service.slug} location={location.slug} />
      {/* pb: clears fixed mobile call bar */}
      <main className="pb-24 md:pb-0">
        <Hero service={service} location={location} />
        <ServiceSection service={service} location={location} />
        <LocationSection service={service} location={location} />
        <CTASection service={service} location={location} />
        <FAQSection service={service} location={location} />
      </main>
      <SiteFooter />
    </>
  );
}
