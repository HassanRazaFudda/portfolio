import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink, CtaBand, JsonLd } from "@/components/ui";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { getProject } from "@/content/projects";
import { breadcrumbLd, graph, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, image: `/services/${s.slug}/opengraph-image`, imageAlt: `Service: ${s.name}` });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "Service",
            name: s.name,
            description: s.metaDescription,
            url: `${site.url}/services/${s.slug}`,
            provider: { "@id": `${site.url}/#person` },
            areaServed: "Worldwide",
          },
          {
            "@type": "FAQPage",
            mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
        )}
      />

      <section className="wrap pt-12 pb-16 md:pt-20 md:pb-24">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
          <Link href="/services" className="text-ink-3 hover:text-ink">
            Services
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{s.name}</span>
        </nav>
        <h1 className="mt-8 max-w-5xl text-5xl sm:text-6xl md:text-7xl">{s.h1}</h1>
        <p className="mt-8 max-w-3xl text-lg text-ink-2 md:text-xl md:leading-relaxed">{s.intro}</p>
        <Link href="/contact" className="btn btn-primary mt-10">
          Get in touch
        </Link>
      </section>

      {s.howItWorks && (
        <section aria-labelledby="how-title" className="border-t border-line bg-paper-2">
          <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-24">
            <h2 id="how-title" className="text-4xl md:col-span-4 md:text-5xl" data-reveal>
              How it works, in plain words
            </h2>
            <div className="space-y-6 md:col-span-7 md:col-start-6">
              {s.howItWorks.map((t) => (
                <p key={t} className="text-lg text-ink-2" data-reveal>
                  {t}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="looks-title" className="border-t border-line">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <h2 id="looks-title" className="text-4xl md:col-span-4 md:text-5xl" data-reveal>
            What this looks like
          </h2>
          <ul className="md:col-span-7 md:col-start-6">
            {s.looksLike.map((item) => (
              <li key={item} className="flex gap-4 border-b border-line py-5 text-lg text-ink" data-reveal>
                <span aria-hidden="true" className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="related-title" className="border-t border-line bg-paper-2">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <h2 id="related-title" className="text-4xl md:col-span-4 md:text-5xl" data-reveal>
            Related work
          </h2>
          <ul className="grid gap-4 md:col-span-7 md:col-start-6">
            {s.related.map((r) => (
              <li key={r.slug} data-reveal>
                <Link
                  href={`/work/${r.slug}`}
                  className="group block rounded-2xl border border-line bg-card p-6 no-underline transition-colors hover:border-ink"
                >
                  <span className="font-serif text-2xl text-ink">{r.name}</span>
                  <span className="mt-1 block text-ink-2">{r.text.charAt(0).toUpperCase() + r.text.slice(1)}</span>
                  <span className="link-arrow mt-4 text-[0.95rem]">
                    {getProject(r.slug)?.linkLabel ?? `Read the ${r.name} case study`}
                    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" className="arrow" fill="none">
                      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-line">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <h2 id="faq-title" className="text-4xl md:col-span-4 md:text-5xl" data-reveal>
            Common questions
          </h2>
          <div className="md:col-span-7 md:col-start-6">
            {s.faq.map((f) => (
              <details key={f.q} className="group border-b border-line-strong" data-reveal>
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-lg font-medium text-ink md:text-xl">
                  {f.q}
                  <span aria-hidden="true" className="faq-icon mt-1 text-2xl leading-none text-accent transition-transform duration-300">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want to see if this fits your business?" text="Tell me how things work today." />

      <section aria-labelledby="other-title" className="wrap py-16">
        <h2 id="other-title" className="eyebrow">
          Other services
        </h2>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {others.map((o) => (
            <li key={o.slug}>
              <ArrowLink href={`/services/${o.slug}`}>{o.name}</ArrowLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
