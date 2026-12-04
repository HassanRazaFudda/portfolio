import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

const lastModified = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  });

  return [
    page("", 1),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/work", 0.8),
    ...projects.map((p) => ({ ...page(`/work/${p.slug}`, 0.7), ...(p.cover ? { images: [`${site.url}${p.cover.src}`] } : {}) })),
    page("/about", 0.6),
    page("/contact", 0.6),
  ];
}
