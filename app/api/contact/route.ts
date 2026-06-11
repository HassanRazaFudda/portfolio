import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  details?: unknown;
};

const requiredEnvVars = ["SMTP_USER", "SMTP_PASS", "CONTACT_TO_EMAIL"] as const;

function getEnv(name: (typeof requiredEnvVars)[number] | "SMTP_HOST" | "SMTP_PORT" | "CONTACT_FROM_EMAIL" | "CONTACT_FROM_NAME") {
  return process.env[name]?.trim();
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  const missingEnv = requiredEnvVars.filter((name) => !getEnv(name));

  if (missingEnv.length > 0) {
    return Response.json(
      { message: `Email service is missing configuration: ${missingEnv.join(", ")}` },
      { status: 500 }
    );
  }

  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const details = typeof payload.details === "string" ? payload.details.trim() : "";

  if (!name || !email || !details) {
    return Response.json({ message: "Please fill in name, email, and project details." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  if (name.length > 120 || email.length > 180 || details.length > 4000) {
    return Response.json({ message: "Please keep the message shorter and try again." }, { status: 400 });
  }

  const smtpHost = getEnv("SMTP_HOST") ?? "smtp.office365.com";
  const smtpPort = Number(getEnv("SMTP_PORT") ?? "587");
  const smtpUser = getEnv("SMTP_USER")!;
  const smtpPass = getEnv("SMTP_PASS")!;
  const toEmail = getEnv("CONTACT_TO_EMAIL")!;
  const fromEmail = getEnv("CONTACT_FROM_EMAIL") ?? smtpUser;
  const fromName = getEnv("CONTACT_FROM_NAME") ?? "Hassan Raza Portfolio";
  const from = `"${fromName}" <${fromEmail}>`;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  console.log("Sending contact email with config:", { smtpHost, smtpPort, from, toEmail });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeDetails = escapeHtml(details).replace(/\n/g, "<br />");

  try {
    await transporter.sendMail({
      from,
      to: toEmail,
      replyTo: email,
      subject: `New portfolio inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nProject details:\n${details}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
          <h2 style="margin: 0 0 16px;">New portfolio inquiry</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Project details:</strong></p>
          <div style="padding: 16px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb;">
            ${safeDetails}
          </div>
        </div>
      `,
    });

    await transporter.sendMail({
      from,
      to: email,
      subject: "Thanks for reaching out - Hassan Raza",
      text: `Hi ${name},\n\nThanks for reaching out through my portfolio. I received your message and will respond within 24 hours.\n\nYour message:\n${details}\n\nBest,\nHassan Raza`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
          <h2 style="margin: 0 0 16px;">Thanks for reaching out, ${safeName}</h2>
          <p>I received your message and will respond within 24 hours.</p>
          <p style="margin-top: 20px;"><strong>Your message:</strong></p>
          <div style="padding: 16px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb;">
            ${safeDetails}
          </div>
          <p style="margin-top: 20px;">Best,<br />Hassan Raza</p>
        </div>
      `,
    });

    return Response.json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact email failed:", error);

    const response = error instanceof Error ? error.message : "";

    if (response.includes("basic authentication is disabled") || response.includes("535 5.7.139")) {
      return Response.json(
        {
          message:
            "Microsoft SMTP rejected the login because basic SMTP authentication is disabled for this mailbox or tenant.",
        },
        { status: 502 }
      );
    }

    return Response.json(
      { message: "Message could not be sent right now. Please try again later." },
      { status: 502 }
    );
  }
}
