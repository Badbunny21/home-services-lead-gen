import type { MetadataRoute } from "next";
import { getAllServiceLocationPairs } from "@/lib/resolvePage";

const base =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
  ];
  for (const { service, location } of getAllServiceLocationPairs()) {
    entries.push({
      url: `${base}/${service}/${location}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }
  return entries;
}
