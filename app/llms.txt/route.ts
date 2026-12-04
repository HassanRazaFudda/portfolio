// /llms.txt: a plain-text summary of the site for AI assistants and answer engines (https://llmstxt.org).
// Built from the same content files as the pages, so it never drifts from what the site says.
import { faq } from "@/content/home";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is a ${site.jobTitle} based in ${site.location}, building custom software and AI automation for businesses: WhatsApp, Instagram and website AI assistants, automation of repetitive tasks, connections between AI tools and business systems, internal tools and SaaS products. Clients so far are in Pakistan, the US, the UAE, the UK and Mauritius.`,
    "",
    "Key facts:",
    `- Role: ${site.jobTitle}`,
    `- Location: ${site.location}. Works with businesses worldwide over video calls, WhatsApp and email.`,
    "- Every project starts with a written plan that includes the price and timeline.",
    "- The client owns the code, accounts and data once the project is paid for.",
    `- Contact: ${site.email}, WhatsApp ${site.whatsapp.display}, or the form at ${u("/contact")}`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.short}`),
    "",
    "## Case studies",
    "",
    ...projects.map((p) => `- [${p.name}](${u(`/work/${p.slug}`)}): ${p.metaDescription}`),
    "",
    "## About and contact",
    "",
    `- [About ${site.name}](${u("/about")}): background, experience, education and certifications.`,
    `- [Contact](${u("/contact")}): email, WhatsApp and a contact form.`,
    `- [Resume (PDF)](${u(site.resume)})`,
    "",
    "## Frequently asked questions",
    "",
    ...faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Optional",
    "",
    `- [LinkedIn](${site.linkedin.href})`,
    `- [GitHub](${site.github.href})`,
    `- [Upwork](${site.upwork.href})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
