import Image from "next/image";
import Link from "next/link";
import HeroScroll from "@/components/HeroScroll";
import { ArrowLink, CtaBand, JsonLd, SectionHead, Tag } from "@/components/ui";
import { aboutShort, faq, hero, problems, steps, techGroups } from "@/content/home";
import { featuredProjects } from "@/content/projects";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { graph, pageMeta, personLd, serviceLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Custom Software and AI Automation | Hassan Raza",
  description:
    "Full-stack software engineer in Karachi. I build custom software, WhatsApp and Instagram AI assistants, and automation for businesses worldwide.",
  path: "/",
});

const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en", publisher: { "@id": `${site.url}/#person` } },
          personLd,
          serviceLd,
          {
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        )}
      />

      <HeroScroll />

      <div className="border-y border-line bg-paper-2">
        <p className="wrap py-5 text-center text-[0.95rem] text-ink-2">{hero.note}</p>
      </div>

      {/* Problems */}
      <section aria-labelledby="problems-title" className="wrap py-24 md:py-32">
        <SectionHead id="problems-title" eyebrow="The problems I solve" title="Does this sound like your business?" />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {problems.map((p, i) => {
            const s = getService(p.service)!;
            return (
              <li key={p.title} className="flex flex-col bg-paper p-7 md:p-10" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <span className="font-mono text-sm text-ink-3">{pad(i + 1)}</span>
                <h3 className="mt-6 text-[1.9rem] md:text-[2.2rem]">{p.title}</h3>
                <p className="mt-4 max-w-md text-ink-2">{p.text}</p>
                <ArrowLink href={`/services/${s.slug}`} className="mt-8 self-start">
                  {s.name}
                </ArrowLink>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="border-t border-line bg-paper-2">
        <div className="wrap py-24 md:py-32">
          <SectionHead
            id="services-title"
            eyebrow="Services"
            title="What I can build for you"
            intro="Six ways I help businesses save time and serve customers better. Each one links to real work I have done."
          />
          <ol className="mt-14 border-t border-line-strong">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b border-line-strong" data-reveal>
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid gap-3 py-8 no-underline md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <span className="font-mono text-sm text-ink-3 md:col-span-1">{pad(i + 1)}</span>
                  <h3 className="text-3xl text-ink transition-colors group-hover:text-accent md:col-span-5 md:text-[2.4rem]">{s.name}</h3>
                  <p className="text-ink-2 md:col-span-4">{s.short}</p>
                  <span className="link-arrow text-[0.95rem] md:col-span-2 md:justify-self-end md:self-center">
                    <span className="md:sr-only">{s.linkLabel}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      width="14"
                      height="14"
                      className="arrow md:h-11 md:w-11 md:rounded-full md:border md:border-line-strong md:p-3.5 md:transition-colors md:group-hover:border-accent md:group-hover:bg-accent md:group-hover:text-paper"
                      fill="none"
                    >
                      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-12" data-reveal>
            <Link href="/services" className="btn btn-secondary">
              See all services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured work: cards pin and stack as you scroll */}
      <section aria-labelledby="work-title" className="wrap py-24 md:py-32">
        <SectionHead
          id="work-title"
          eyebrow="Case studies"
          title="Selected work"
          intro="Real products, used by real businesses. Here is what each one does and what changed."
        />
        <ol className="mt-14">
          {featuredProjects.map((p, i) => (
            <li
              key={p.slug}
              className="mb-8 md:sticky md:top-[var(--stack-top)] md:mb-16"
              style={{ ["--stack-top" as string]: `calc(5.5rem + ${i * 1.25}rem)` }}
            >
              <article className="grid overflow-hidden rounded-3xl border border-line bg-card shadow-[0_30px_60px_-40px_rgba(40,30,20,0.35)] md:grid-cols-12">
                <div className="flex flex-col p-7 md:col-span-5 md:p-10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-ink-3">{pad(i + 1)}</span>
                    {i === 0 && <span className="rounded-full bg-accent-soft px-3 py-1 text-[0.8125rem] text-accent-2">My flagship project</span>}
                  </div>
                  <h3 className="mt-6 text-4xl md:text-5xl">{p.name}</h3>
                  <p className="mt-5 text-ink-2">{p.featuredLine}</p>
                  <ArrowLink href={`/work/${p.slug}`} className="mt-auto pt-8">
                    {p.linkLabel}
                  </ArrowLink>
                </div>
                {/* Phones: the image keeps its own 16:10 shape, so nothing is cropped. Wider: it fills the card. */}
                <div className={`relative bg-paper-2 md:col-span-7 ${p.cover ? "aspect-[16/10] md:aspect-auto" : "min-h-64"}`}>
                  {p.cover ? (
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="object-contain md:object-cover md:object-left-top"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-end gap-3 p-8 md:p-10">
                      <span aria-hidden="true" data-word={p.name} className="font-serif text-6xl text-ink/15 before:content-[attr(data-word)] md:text-8xl" />
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
        <div className="mt-4" data-reveal>
          <Link href="/work" className="btn btn-secondary">
            See all projects
          </Link>
        </div>
      </section>

      {/* How I work */}
      <section aria-labelledby="process-title" className="border-t border-line bg-paper-2">
        <div className="wrap py-24 md:py-32">
          <SectionHead id="process-title" eyebrow="How I work" title="How a project works" />
          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ink pt-6" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <span className="font-mono text-sm text-ink-3">Step {i + 1}</span>
                <h3 className="mt-3 text-[1.75rem]">{s.title}</h3>
                <p className="mt-3 text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section aria-labelledby="about-title" className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-4" data-reveal>
          <p className="eyebrow mb-4">About</p>
          <h2 id="about-title" className="text-[2.25rem] sm:text-5xl md:text-[3.5rem]">
            About me
          </h2>
          {site.photo && (
            <Image
              src={site.photo.src}
              alt={site.photoAlt}
              width={site.photo.width}
              height={site.photo.height}
              sizes="(min-width: 768px) 30vw, 100vw"
              className="mt-8 w-full max-w-xs rounded-2xl"
            />
          )}
        </div>
        <div className="md:col-span-7 md:col-start-6" data-reveal>
          <p className="text-xl leading-relaxed text-ink-2 md:text-[1.4rem] md:leading-[1.6]">{aboutShort}</p>
          <ArrowLink href="/about" className="mt-8">
            More about me
          </ArrowLink>
        </div>
      </section>

      {/* Tech */}
      <section aria-labelledby="tech-title" className="border-t border-line">
        <div className="wrap py-24 md:py-32">
          <SectionHead id="tech-title" eyebrow="For technical readers" title="Tech I work with" intro="For technical teams and recruiters. Business owners can skip this part." />
          <dl className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {techGroups.map((g) => (
              <div key={g.label} data-reveal>
                <dt className="eyebrow">{g.label}</dt>
                <dd className="mt-3 text-ink-2">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-line bg-paper-2">
        <div className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-4">
            <SectionHead id="faq-title" eyebrow="FAQ" title="Questions business owners ask" />
          </div>
          <div className="md:col-span-8">
            {faq.map((f) => (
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

      <CtaBand
        title="Tell me what is slowing your business down"
        text="Send a few lines about your business and what you want to automate, build or fix. I reply within one working day."
        primary={{ label: "Start a conversation", href: "/contact" }}
        showWhatsApp
      />
    </>
  );
}
