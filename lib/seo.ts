import type { Metadata } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

const defaultOgAlt = "Hassan Raza, Full-Stack Software Engineer: custom software and AI automation for businesses";

/** Per-page metadata with an exact title, canonical URL and social tags. */
export function pageMeta({
  title,
  description,
  path,
  image = "/opengraph-image",
  imageAlt = defaultOgAlt,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const personId = `${site.url}/#person`;

export const personLd = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  jobTitle: site.jobTitle,
  url: site.url,
  ...(site.photo ? { image: `${site.url}${site.photo.src}` } : {}),
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressRegion: "Sindh", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Sindh Madressatul Islam University" },
  sameAs: [site.linkedin.href, site.github.href, site.upwork.href],
  knowsAbout: [
    "Custom software development",
    "AI automation",
    "WhatsApp chatbots",
    "SaaS development",
    "Node.js",
    "NestJS",
    "Next.js",
    "PostgreSQL",
    "MongoDB",
  ],
};

export const serviceLd = {
  "@type": "ProfessionalService",
  "@id": `${site.url}/#service`,
  name: "Hassan Raza: Custom Software and AI Automation",
  url: `${site.url}/services`,
  email: site.email,
  provider: { "@id": personId },
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressRegion: "Sindh", addressCountry: "PK" },
  areaServed: [{ "@type": "City", name: "Karachi" }, { "@type": "Country", name: "Pakistan" }, "Worldwide"],
  serviceType: services.map((s) => s.name),
};

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
