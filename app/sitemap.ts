import type { MetadataRoute } from "next";

const siteUrl = "https://www.hassan-raza.live";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-06-10"),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/opengraph-image`],
    },
  ];
}
