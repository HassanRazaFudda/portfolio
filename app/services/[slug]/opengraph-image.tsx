import { ogImage, ogSize } from "@/lib/og";
import { getService, services } from "@/content/services";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Service by Hassan Raza";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  return ogImage({ kicker: "Service", title: s?.h1 ?? "Service" });
}
