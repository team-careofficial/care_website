import { NextResponse } from "next/server";

export const runtime = "nodejs";

const TOPICS = new Set(["investors", "research", "institutions", "education", "manufacturing", "media", "general"]);
const hits = new Map<string, { n: number; t: number }>();

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 5;
}
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, (c) => (c === "\n" ? c : " ")).trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ message: "Too many messages. Please try again later." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }
  if (clean(body.company_website, 200)) return NextResponse.json({ ok: true }); // honeypot

  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    topic: TOPICS.has(String(body.topic)) ? String(body.topic) : "general",
    organisation: clean(body.organisation, 160),
    message: clean(body.message, 4000),
  };
  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email) || data.message.length < 10) {
    return NextResponse.json({ message: "Please check the form and try again." }, { status: 422 });
  }

  const subject = `[QUBE · ${data.topic}] ${data.name}`;
  const text = `Name: ${data.name}\nEmail: ${data.email}\nOrganisation: ${data.organisation || "-"}\nType: ${data.topic}\n\n${data.message}`;

  try {
    if (process.env.CONTACT_WEBHOOK_URL) {
      const r = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, subject, text }),
      });
      if (!r.ok) throw new Error("webhook");
    } else if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "QUBE Website <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL],
          reply_to: data.email,
          subject,
          text,
        }),
      });
      if (!r.ok) throw new Error("resend");
    } else {
      return NextResponse.json(
        { message: "Our contact inbox is being set up. Please try again soon." },
        { status: 503 },
      );
    }
  } catch {
    return NextResponse.json({ message: "We could not send your message. Please try again later." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
