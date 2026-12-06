import type { MetadataRoute } from "next";
import { yaklasanTurlar } from "@/lib/turlar";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const turlar = await yaklasanTurlar();
  return [
    { url: site.url, changeFrequency: "daily", priority: 1 },
    ...turlar.map((t) => ({ url: `${site.url}/tur/${t.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    { url: `${site.url}/kvkk`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
