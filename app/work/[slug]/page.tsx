import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { ArrowLink, CtaBand, JsonLd } from "@/components/ui";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbLd, graph, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.metaTitle, description: p.metaDescription, path: `/work/${p.slug}`, image: `/work/${p.slug}/opengraph-image`, imageAlt: `Case study: ${p.name}` });
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-t border-line py-14 md:grid-cols-12 md:gap-10 md:py-20">
      <div className="md:col-span-4">
        {/* The label stays pinned while its section scrolls past. */}
        <h2 id={id} className="text-4xl md:sticky md:top-28 md:text-5xl">
          {title}
        </h2>
      </div>
      <div className="md:col-span-7 md:col-start-6" data-reveal>
        {children}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const service = getService(p.relatedService)!;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "CreativeWork",
            name: p.name,
            headline: p.h1,
            description: p.metaDescription,
            url: `${site.url}/work/${p.slug}`,
            creator: { "@id": `${site.url}/#person` },
            ...(p.cover ? { image: `${site.url}${p.cover.src}` } : {}),
          },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: p.name, path: `/work/${p.slug}` },
          ]),
        )}
      />

      <header className="wrap pt-12 md:pt-20">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
          <Link href="/work" className="text-ink-3 hover:text-ink">
            Work
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{p.name}</span>
        </nav>
        <h1 className="mt-8 max-w-5xl text-[2.6rem] leading-[1.04] sm:text-6xl md:text-[4.25rem]">{p.h1}</h1>
        <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-2 text-ink">
                {f.href ? (
                  <a href={f.href} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                    {f.value}
                  </a>
                ) : (
                  f.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {p.cover && (
        <div className="wrap mt-12 md:mt-16">
          <Image
            src={p.cover.src}
            alt={p.cover.alt}
            width={p.cover.width}
            height={p.cover.height}
            sizes="(min-width: 1216px) 1152px, 100vw"
            preload
            className="h-auto w-full rounded-3xl border border-line"
          />
        </div>
      )}

      <div className="wrap mt-16 md:mt-24">
        <Block id="problem" title="The problem">
          <p className="text-lg leading-relaxed text-ink-2 md:text-xl">{p.problem}</p>
        </Block>

        <Block id="built" title="What I built">
          {p.builtIntro && <p className="mb-6 text-lg leading-relaxed text-ink-2 md:text-xl">{p.builtIntro}</p>}
          {p.built.length > 1 ? (
            <ul>
              {p.built.map((b) => (
                <li key={b} className="flex gap-4 border-b border-line py-4 text-lg text-ink">
                  <span aria-hidden="true" className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-lg leading-relaxed text-ink-2 md:text-xl">{p.built[0]}</p>
          )}
        </Block>

        <Block id="result" title="The result">
          <div className="space-y-5">
            {p.result.map((r) => (
              <p key={r} className="font-serif text-[1.85rem] leading-snug text-ink md:text-[2.3rem]">
                {r}
              </p>
            ))}
          </div>
        </Block>
      </div>

      {p.slides && p.slides.length > 0 && (
        <div className="border-t border-line bg-paper-2 py-16 md:py-24">
          <div className="wrap">
            <h2 className="mb-10 text-4xl md:text-5xl">Screenshots</h2>
            <Gallery images={p.slides} label={`${p.name} screenshots`} />
          </div>
        </div>
      )}

      <div className="wrap grid gap-6 py-16 md:grid-cols-2 md:py-20">
        {p.tech && (
          <section aria-labelledby="tech" className="rounded-2xl border border-line p-7">
            <h2 id="tech" className="eyebrow">
              Tech used (for technical readers)
            </h2>
            <p className="mt-4 text-ink-2">{p.tech.join(", ")}</p>
          </section>
        )}
        <section aria-labelledby="related" className="rounded-2xl border border-line p-7">
          <h2 id="related" className="eyebrow">
            Related service
          </h2>
          <ArrowLink href={`/services/${service.slug}`} className="mt-4 text-lg">
            {service.name}
          </ArrowLink>
        </section>
      </div>

      <nav aria-label="Next project" className="border-t border-line">
        <Link href={`/work/${next.slug}`} className="wrap group flex items-center justify-between gap-6 py-12 no-underline md:py-16">
          <span>
            <span className="block font-serif text-4xl text-ink transition-colors group-hover:text-accent md:text-6xl">
              Next project: {next.name}
            </span>
          </span>
          <svg aria-hidden="true" viewBox="0 0 16 16" width="32" height="32" className="shrink-0 text-ink transition-transform duration-300 group-hover:translate-x-1" fill="none">
            <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </nav>

      <CtaBand title="Want to work together?" text="Tell me about your business and what you want to build, automate or fix." />
    </>
  );
}
