import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ashacelebration.com";
  const locales = ["en", "hi"];
  const paths = ["", "/marriage-lawn", "/party-lawn", "/hotel", "/gallery", "/contact"];

  const entries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1.0 : 0.8,
        alternates: {
          languages: {
            en: `${baseUrl}/en${path}`,
            hi: `${baseUrl}/hi${path}`,
          },
        },
      });
    }
  }

  return entries;
}
