import type { MetadataRoute } from "next";
import { articleFor } from "@/lib/article";
import { serviceSlugs } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ahm-insights.ma";
  const locales = ["fr", "en"] as const;
  const paths = ["", "/cabinet", "/metiers", "/journal", "/ressources", "/contact", "/cookies"];
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const path of paths) {
      entries.push({ url: `${base}/${locale}${path}`, lastModified: new Date("2026-12-02") });
    }
    for (const slug of serviceSlugs) {
      entries.push({ url: `${base}/${locale}/metiers/${slug}`, lastModified: new Date("2026-12-02") });
    }
    entries.push({
      url: `${base}/${locale}/journal/${articleFor(locale).slug}`,
      lastModified: new Date("2026-09-16"),
    });
  }
  return entries;
}
