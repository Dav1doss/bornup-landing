import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

type Lead = { name?: string; phone?: string; email?: string; services?: string[]; source?: string; lang?: string; trap?: string };

/** The lead itself always arrives in Ukrainian; this line tells which version of the site the client read. */
const SITE_LANG: Record<string, string> = { uk: "українська", ru: "російська", en: "англійська", pl: "польська", de: "німецька" };

const clean = (v: unknown, max = 300) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, max);

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }
  // Honeypot: bots fill the hidden field.
  if (body.trap) {
    console.warn("[lead] skipped: the hidden field was filled in");
    return NextResponse.json({ ok: true });
  }

  const lead = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    email: clean(body.email, 160),
    services: Array.isArray(body.services) ? body.services.map((s) => clean(s, 60)).slice(0, 10) : [],
    source: clean(body.source, 120),
    lang: SITE_LANG[clean(body.lang, 5)] ?? "",
  };
  if (!lead.name || !lead.phone) {
    return NextResponse.json({ ok: false, error: "name_and_phone_required" }, { status: 422 });
  }
  if (!lead.services.some(Boolean)) {
    return NextResponse.json({ ok: false, error: "service_required" }, { status: 422 });
  }

  const text = [
    "🟢 Нова заявка з сайту BornUp",
    `Імʼя: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    lead.email && `Email: ${lead.email}`,
    lead.services.length ? `Що потрібно: ${lead.services.join(", ")}` : "",
    lead.source && `Звідки: ${lead.source}`,
    lead.lang && `Мова сайту: ${lead.lang}`,
  ]
    .filter(Boolean)
    .join("\n");

  const jobs: Promise<unknown>[] = [];

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    jobs.push(
      fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      }).then((r) => {
        if (!r.ok) throw new Error(`telegram ${r.status}`);
      }),
    );
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_EMAIL_TO, LEAD_EMAIL_FROM } = process.env;
  if (SMTP_HOST && SMTP_USER && SMTP_PASS && LEAD_EMAIL_TO) {
    const port = Number(SMTP_PORT || 465);
    const mailer = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
    jobs.push(
      mailer.sendMail({
        from: LEAD_EMAIL_FROM || SMTP_USER,
        to: LEAD_EMAIL_TO,
        replyTo: lead.email || undefined,
        subject: `Заявка з сайту: ${lead.name}`,
        text,
      }),
    );
  }

  if (!jobs.length) {
    // Nothing configured yet (e.g. local dev): log the lead so the form can still be tested.
    console.warn("[lead] No TELEGRAM_* or SMTP_* env vars set. Lead:\n" + text);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === "fulfilled");
  results.forEach((r) => r.status === "rejected" && console.error("[lead] delivery failed:", r.reason));
  return delivered
    ? NextResponse.json({ ok: true, delivered: true })
    : NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
}
