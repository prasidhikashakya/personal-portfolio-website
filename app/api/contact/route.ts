import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";

const allowedTopics = new Set([
  "Marketing strategy",
  "Lead generation",
  "AI and automation",
  "SEO and website optimization",
  "Something else",
]);

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Please send a valid form submission." }, { status: 400 });
  }

  // Quietly discard automated submissions caught by the hidden honeypot.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 254);
  const topic = clean(body.topic, 80);
  const message = clean(body.message, 5000);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2 || !emailPattern.test(email) || !allowedTopics.has(topic) || message.length < 10) {
    return NextResponse.json({ message: "Please check your name, email, topic, and message, then try again." }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env;
  const port = Number(SMTP_PORT || 0);
  if (!SMTP_HOST || !port || !SMTP_USER || !SMTP_PASSWORD) {
    return NextResponse.json(
      { message: "Email delivery is not configured yet. Please email prasidhikashakya@gmail.com directly." },
      { status: 503 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    });
    await transporter.sendMail({
      from: `Prasidhika Shakya Website <${SMTP_USER}>`,
      to: siteConfig.email,
      replyTo: email,
      subject: `Website inquiry: ${topic}`,
      text: `A new message was sent through prasidhikashakya.com.\n\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`,
    });
    return NextResponse.json({ ok: true, message: "Thanks — your message has been sent. I’ll be in touch soon." });
  } catch (error) {
    console.error("Contact email delivery failed", error);
    return NextResponse.json(
      { message: "Your message could not be sent right now. Please email prasidhikashakya@gmail.com directly." },
      { status: 502 },
    );
  }
}
