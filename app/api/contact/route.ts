import nodemailer from "nodemailer";
import { site } from "@/content/site";

export const runtime = "nodejs";

const requiredEnvVars = ["SMTP_USER", "SMTP_PASS", "CONTACT_TO_EMAIL"] as const;
const SERVER_ERROR = `Your message could not be sent. Please try again, or email me at ${site.email}.`;

const env = (name: string) => process.env[name]?.trim();
const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Please fill in your name, email and message." }, { status: 400 });
  }

  const name = str(payload.name);
  const email = str(payload.email).toLowerCase();
  const business = str(payload.business);
  const details = str(payload.details);

  // Spam trap: real visitors never see or fill this field. Pretend success.
  if (str(payload.website)) return Response.json({ message: "ok" });

  if (!name || !email || !details) {
    return Response.json({ message: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return Response.json({ message: "Please check your email address." }, { status: 400 });
  }
  if (name.length > 120 || email.length > 180 || business.length > 160 || details.length > 4000) {
    return Response.json({ message: "Please keep the message a little shorter and try again." }, { status: 400 });
  }

  const missing = requiredEnvVars.filter((n) => !env(n));
  if (missing.length > 0) {
    console.error("Contact form is missing configuration:", missing.join(", "));
    return Response.json({ message: SERVER_ERROR }, { status: 500 });
  }

  const smtpPort = Number(env("SMTP_PORT") ?? "587");
  const smtpUser = env("SMTP_USER")!;
  const from = `"${env("CONTACT_FROM_NAME") ?? "Hassan Raza"}" <${env("CONTACT_FROM_EMAIL") ?? smtpUser}>`;

  const transporter = nodemailer.createTransport({
    host: env("SMTP_HOST") ?? "smtp.office365.com",
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: env("SMTP_PASS")! },
  });

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    business: escapeHtml(business),
    details: escapeHtml(details).replace(/\n/g, "<br />"),
  };
  const box = "padding:16px;border:1px solid #dcd5c8;border-radius:8px;background:#fbfaf6;";
  const wrap = (inner: string) => `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#171614;">${inner}</div>`;

  try {
    await transporter.sendMail({
      from,
      to: env("CONTACT_TO_EMAIL")!,
      replyTo: email,
      subject: `New enquiry from ${name}${business ? ` (${business})` : ""}`,
      text: `Name: ${name}\nEmail: ${email}\nBusiness: ${business || "-"}\n\nMessage:\n${details}`,
      html: wrap(
        `<h2 style="margin:0 0 16px;">New enquiry</h2>
         <p><strong>Name:</strong> ${safe.name}<br /><strong>Email:</strong> ${safe.email}<br /><strong>Business:</strong> ${safe.business || "-"}</p>
         <div style="${box}">${safe.details}</div>`,
      ),
    });

    await transporter.sendMail({
      from,
      to: email,
      replyTo: site.email,
      subject: `Thanks for your message, ${name}`,
      text: `Hi ${name},\n\nThanks for getting in touch. I have received your message and will reply within one working day.\n\nYour message:\n${details}\n\nHassan Raza\nhassan-raza.live`,
      html: wrap(
        `<p>Hi ${safe.name},</p>
         <p>Thanks for getting in touch. I have received your message and will reply within one working day.</p>
         <p style="margin-top:20px;"><strong>Your message:</strong></p>
         <div style="${box}">${safe.details}</div>
         <p style="margin-top:20px;">Hassan Raza<br /><a href="${site.url}" style="color:#1e5b47;">hassan-raza.live</a></p>`,
      ),
    });

    return Response.json({ message: "ok" });
  } catch (error) {
    console.error("Contact email failed:", error instanceof Error ? error.message : error);
    return Response.json({ message: SERVER_ERROR }, { status: 502 });
  }
}
