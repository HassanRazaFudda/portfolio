import ContactForm from "@/components/ContactForm";
import { JsonLd } from "@/components/ui";
import { site } from "@/content/site";
import { breadcrumbLd, graph, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Hassan Raza: Software and AI Automation",
  description: "Tell me what you want to automate, build or fix. Send a message, email me or reach me on WhatsApp and LinkedIn.",
  path: "/contact",
});

const ways = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "WhatsApp", value: site.whatsapp.display, href: site.whatsapp.href, external: true },
  { label: "LinkedIn", value: site.linkedin.display, href: site.linkedin.href, external: true },
  { label: "GitHub", value: site.github.display, href: site.github.href, external: true },
  { label: "Upwork", value: "Upwork profile", href: site.upwork.href, external: true },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "ContactPage", url: `${site.url}/contact`, about: { "@id": `${site.url}/#person` } },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        )}
      />
      <section className="wrap grid gap-14 pt-16 pb-24 md:grid-cols-12 md:pt-24 md:pb-32">
        <div className="md:col-span-5">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-5 text-5xl sm:text-6xl md:text-7xl">Let&rsquo;s talk about your business</h1>
          <p className="mt-8 max-w-md text-lg text-ink-2">
            Tell me what you want to automate, build or fix. You do not need a detailed brief. A few sentences about your business is enough to start.
          </p>

          <h2 className="mt-14 text-3xl">Other ways to reach me</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {ways.map((w) => (
              <div key={w.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <dt className="eyebrow">{w.label}</dt>
                <dd>
                  <a
                    href={w.href}
                    className="break-all text-ink underline decoration-line-strong hover:decoration-ink"
                    {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {w.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-7">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
