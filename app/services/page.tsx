import Link from "next/link";
import { CtaBand, JsonLd } from "@/components/ui";
import { services } from "@/content/services";
import { breadcrumbLd, graph, pageMeta, serviceLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software and AI Automation Services | Hassan Raza",
  description:
    "AI automation, WhatsApp and Instagram chatbots, custom software, SaaS development and fixing slow systems, explained in plain words.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={graph(serviceLd, breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]))} />
      <section className="wrap pt-16 pb-16 md:pt-24 md:pb-20">
        <p className="eyebrow">Services</p>
        <h1 className="mt-5 max-w-4xl text-5xl sm:text-6xl md:text-7xl">Software and AI automation services for businesses</h1>
        <p className="mt-8 max-w-2xl text-lg text-ink-2 md:text-xl">
          Most businesses do not need &ldquo;more technology&rdquo;. They need less manual work, faster replies to customers, and software that does not slow them down.
          These are the six ways I help.
        </p>
      </section>

      <section aria-label="All services" className="wrap pb-24 md:pb-32">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-card p-7 no-underline transition-colors hover:border-ink md:p-8"
              >
                <span className="font-mono text-sm text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-6 text-3xl text-ink">{s.name}</h2>
                <p className="mt-4 text-ink-2">{s.short}</p>
                <span className="link-arrow mt-auto pt-8 text-[0.95rem]">
                  {s.linkLabel}
                  <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" className="arrow" fill="none">
                    <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Not sure which one you need?" text="Describe your problem in your own words and I will tell you what I would build." />
    </>
  );
}
