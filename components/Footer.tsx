import Link from "next/link";
import { site } from "@/content/site";
import { services } from "@/content/services";

const workLinks = [
  { href: "/work/convitor", label: "Convitor" },
  { href: "/work/ticketbox", label: "TicketBox.mu" },
  { href: "/work/orbit", label: "Orbit" },
  { href: "/work/order-booker", label: "Order Booker" },
  { href: "/work", label: "All projects" },
];

const linkCls = "text-ink-2 no-underline hover:text-ink hover:underline";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-3 text-ink-2">Full-Stack Software Engineer, Karachi, Pakistan.</p>
          <p className="mt-2 max-w-xs text-ink-2">Custom software, AI assistants and business automation for clients in Pakistan and abroad.</p>
        </div>
        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="eyebrow mb-4 font-mono">Services</h2>
          <ul className="space-y-2.5 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={linkCls}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Work" className="md:col-span-2">
          <h2 className="eyebrow mb-4 font-mono">Work</h2>
          <ul className="space-y-2.5 text-[0.95rem]">
            {workLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="eyebrow mb-4 font-mono">Contact</h2>
          <ul className="space-y-2.5 text-[0.95rem]">
            <li>
              <a href={`mailto:${site.email}`} className={linkCls}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsapp.href} className={linkCls} target="_blank" rel="noopener noreferrer">
                WhatsApp {site.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={site.linkedin.href} className={linkCls} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github.href} className={linkCls} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap border-t border-line py-6 text-sm text-ink-3">© 2026 {site.name}</div>
    </footer>
  );
}
