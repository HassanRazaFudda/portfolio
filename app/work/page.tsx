import Image from "next/image";
import Link from "next/link";
import { CtaBand, JsonLd, Tag } from "@/components/ui";
import { projects } from "@/content/projects";
import { breadcrumbLd, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Case Studies: Software and AI Projects | Hassan Raza",
  description:
    "Real projects with real results: a WhatsApp and Instagram inbox with AI, a Mauritius booking platform, an AI marketing tool and more.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }]))} />
      <section className="wrap pt-16 pb-16 md:pt-24 md:pb-20">
        <p className="eyebrow">Work</p>
        <h1 className="mt-5 max-w-4xl text-5xl sm:text-6xl md:text-7xl">Projects I have built</h1>
        <p className="mt-8 max-w-2xl text-lg text-ink-2 md:text-xl">
          Every project here is real. Each one shows the problem, what I built, and the result.
        </p>
      </section>

      <section aria-label="All projects" className="wrap pb-24 md:pb-32">
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 2) * 90}ms` }}>
              <Link
                href={`/work/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card no-underline transition-colors hover:border-ink"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
                  {p.cover ? (
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      preload={i === 0}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full items-end p-8">
                      <span aria-hidden="true" data-word={p.name} className="font-serif text-6xl text-ink/15 before:content-[attr(data-word)] md:text-7xl" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <h2 className="text-3xl text-ink md:text-4xl">{p.name}</h2>
                  <p className="mt-3 text-ink-2">{p.cardLine}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <span className="link-arrow mt-auto pt-7 text-[0.95rem]">
                    {p.linkLabel}
                    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" className="arrow" fill="none">
                      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Want to work together?" text="Tell me about your business and what you want to build, automate or fix." />
    </>
  );
}
