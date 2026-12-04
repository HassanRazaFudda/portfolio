import Image from "next/image";
import { CtaBand, JsonLd } from "@/components/ui";
import { certifications, education, experience, freelance, story } from "@/content/about";
import { site } from "@/content/site";
import { breadcrumbLd, graph, pageMeta, personLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Hassan Raza, Full-Stack Software Engineer",
  description:
    "Hassan Raza is a full-stack software engineer in Karachi who builds custom software and AI automation for businesses in Pakistan and abroad.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          // The Person sits inside ProfilePage, the shape Google's profile page validator expects.
          { "@type": "ProfilePage", url: `${site.url}/about`, mainEntity: personLd },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        )}
      />

      <section className="wrap grid gap-12 pt-16 pb-20 md:grid-cols-12 md:pt-24 md:pb-28">
        <div className={site.photo ? "md:col-span-7" : "md:col-span-9"}>
          <p className="eyebrow">About</p>
          <h1 className="mt-5 text-5xl sm:text-6xl md:text-7xl">About Hassan Raza</h1>
          <div className="prose-body mt-10 max-w-2xl md:text-lg">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        {site.photo && (
          <div className="md:col-span-4 md:col-start-9">
            <Image
              src={site.photo.src}
              alt={site.photoAlt}
              width={site.photo.width}
              height={site.photo.height}
              sizes="(min-width: 768px) 30vw, 384px"
              preload
              className="w-full max-w-sm rounded-3xl md:max-w-none"
            />
          </div>
        )}
      </section>

      <section aria-labelledby="exp-title" className="border-t border-line bg-paper-2">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <h2 id="exp-title" className="text-4xl md:col-span-4 md:text-5xl">
            Experience
          </h2>
          <ol className="md:col-span-8">
            {experience.map((job) => (
              <li key={job.company} className="border-b border-line-strong py-8 first:pt-0" data-reveal>
                <h3 className="text-3xl">{job.company}</h3>
                <p className="mt-1 text-ink-2">
                  {job.title}
                  {job.where ? ` · ${job.where}` : ""}
                </p>
                {job.periods.map((period) => (
                  <div key={period.dates} className="mt-5">
                    <p className="font-mono text-sm text-ink">
                      {period.dates}
                      {period.note && <span className="text-ink-3"> ({period.note})</span>}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {period.items.map((it) => (
                        <li key={it} className="flex gap-3 text-ink-2">
                          <span aria-hidden="true" className="mt-[0.7rem] h-1 w-1 shrink-0 rounded-full bg-ink-3" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </li>
            ))}
            <li className="pt-8" data-reveal>
              <h3 className="text-3xl">Freelance and part-time</h3>
              <ul className="mt-5 space-y-5">
                {freelance.map((f) => (
                  <li key={f.name}>
                    <p className="text-ink">
                      <strong className="font-medium">{f.name}</strong> ({f.client}), {f.role} · <span className="font-mono text-sm">{f.dates}</span>
                    </p>
                    <p className="mt-1 text-ink-2">{f.text}</p>
                  </li>
                ))}
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="edu-title" className="border-t border-line">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <h2 id="edu-title" className="text-4xl md:text-5xl">
              Education
            </h2>
          </div>
          <div className="md:col-span-8" data-reveal>
            <p className="text-xl text-ink">{education.degree}</p>
            <p className="mt-1 text-ink-2">
              {education.school} · {education.year}
            </p>
          </div>
          <div className="md:col-span-4">
            <h2 className="text-4xl md:text-5xl">Certifications</h2>
          </div>
          <ul className="space-y-2 md:col-span-8" data-reveal>
            {certifications.map((c) => (
              <li key={c} className="text-lg text-ink-2">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Want to work together?"
        text="Tell me about your business and what you want to build, automate or fix."
        extra={
          <a href={site.resume} className="btn btn-ghost-light" download>
            Download my resume (PDF)
          </a>
        }
      />
    </>
  );
}
