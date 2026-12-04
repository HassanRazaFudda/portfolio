import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" className={`arrow ${className}`} fill="none">
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  id,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`} data-reveal>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id} className="text-[2.25rem] sm:text-5xl md:text-[3.5rem]">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-lg text-ink-2">{intro}</p>}
    </div>
  );
}

/** Dark closing call to action used at the bottom of most pages. */
export function CtaBand({
  title,
  text,
  primary = { label: "Get in touch", href: "/contact" },
  showWhatsApp = false,
  extra,
}: {
  title: string;
  text: string;
  primary?: { label: string; href: string };
  showWhatsApp?: boolean;
  extra?: ReactNode;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-night text-paper">
      <div className="wrap py-20 md:py-28">
        <div className="max-w-3xl" data-reveal>
          <h2 id="cta-title" className="text-4xl sm:text-5xl md:text-6xl">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-paper/75">{text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={primary.href} className="btn btn-light">
              {primary.label}
            </Link>
            {showWhatsApp && (
              <a href={site.whatsapp.href} className="btn btn-ghost-light" target="_blank" rel="noopener noreferrer">
                Message me on WhatsApp
              </a>
            )}
            {extra}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-line px-3 py-1 text-[0.8125rem] text-ink-2">{children}</span>;
}
