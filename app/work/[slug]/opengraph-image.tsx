import { ogImage, ogSize } from "@/lib/og";
import { getProject, projects } from "@/content/projects";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study by Hassan Raza";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  return ogImage({ kicker: "Case study", title: p?.h1 ?? "Case study" });
}
