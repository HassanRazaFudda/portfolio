"use client";

import { useRef, useState } from "react";
import { site } from "@/content/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const field =
  "mt-2 block w-full rounded-xl border border-line-strong bg-card px-4 py-3 text-ink placeholder:text-ink-3 transition-colors focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-accent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!data.name?.trim() || !data.email?.trim() || !data.details?.trim()) {
      setStatus({ kind: "error", message: "Please fill in your name, email and message." });
      statusRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      setStatus({ kind: "error", message: "Please check your email address." });
      statusRef.current?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(body.message);
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : `Your message could not be sent. Please try again, or email me at ${site.email}.`;
      setStatus({ kind: "error", message });
    }
    statusRef.current?.focus();
  }

  if (status.kind === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-3xl border border-line bg-card p-8 outline-none md:p-10">
        <p className="font-serif text-4xl">Thank you.</p>
        <p className="mt-3 text-lg text-ink-2">Your message has reached me. I will reply within one working day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-card p-6 md:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-[0.95rem] font-medium text-ink">
          Your name
          <input name="name" type="text" autoComplete="name" required maxLength={120} className={field} />
        </label>
        <label className="block text-[0.95rem] font-medium text-ink">
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={180} className={field} />
        </label>
      </div>
      <label className="mt-6 block text-[0.95rem] font-medium text-ink">
        Business name <span className="font-normal text-ink-3">(optional)</span>
        <input name="business" type="text" autoComplete="organization" maxLength={160} className={field} />
      </label>
      <label className="mt-6 block text-[0.95rem] font-medium text-ink">
        What would you like help with?
        <textarea
          name="details"
          required
          rows={6}
          maxLength={4000}
          placeholder="For example: customers message us on WhatsApp and Instagram, and some replies get missed."
          className={`${field} resize-y`}
        />
      </label>
      {/* Spam trap: hidden from people, often filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status.kind === "error" && (
          <p role="alert" className="mt-6 rounded-xl bg-[#f6e3dd] px-4 py-3 text-[0.95rem] text-[#7a2614]">
            {status.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary mt-8 w-full disabled:opacity-70 sm:w-auto">
        {status.kind === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
