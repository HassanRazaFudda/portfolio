import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Hassan Raza" },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60svh] flex-col justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 text-5xl sm:text-6xl md:text-7xl">This page does not exist</h1>
      <p className="mt-6 text-lg text-ink-2">The link may be old or mistyped.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/work" className="btn btn-secondary">
          See my work
        </Link>
      </div>
    </section>
  );
}
