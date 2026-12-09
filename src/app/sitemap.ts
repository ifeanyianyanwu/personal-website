import type { MetadataRoute } from "next";
import { getJournal } from "@/lib/journal";
import { siteUrl } from "@/lib/site-url";
import { getCaseStudies } from "@/lib/work";

/** Every page, case study and post. Dates come from content only (no build clock). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [studies, posts] = await Promise.all([getCaseStudies(), getJournal()]);
  return [
    ...["", "/work", "/about", "/journal", "/brief"].map((path) => ({ url: `${siteUrl}${path}` })),
    ...studies.map((s) => ({ url: `${siteUrl}/work/${s.slug}` })),
    ...posts.map((p) => ({ url: `${siteUrl}/journal/${p.slug}`, lastModified: p.date })),
  ];
}
