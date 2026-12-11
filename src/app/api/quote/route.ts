import { NextResponse } from "next/server";

// Receives quote requests. If QUOTE_WEBHOOK_URL is set (e.g. a free Google Apps Script
// web app that appends rows to a Google Sheet), the request is forwarded there.
// Without it, the customer still hands the request over on WhatsApp.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const id = String(body.id || "").slice(0, 40);
  const contact = (body.contact || {}) as Record<string, unknown>;
  if (!id || !contact.phone || !contact.name) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }
  const webhook = process.env.QUOTE_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ ok: true, stored: false });

  const payload = {
    secret: process.env.QUOTE_WEBHOOK_SECRET || "",
    receivedAt: new Date().toISOString(),
    id,
    designName: String(body.designName || "").slice(0, 60),
    tier: String(body.tier || ""),
    source: String(body.source || ""),
    estimate: Number(body.estimate) || 0,
    name: String(contact.name).slice(0, 80),
    phone: String(contact.phone).slice(0, 20),
    city: String(contact.city || "").slice(0, 60),
    size: String(body.size || "").slice(0, 10),
    shoe: String(body.shoe || "").slice(0, 120),
    neededBy: String(body.neededBy || "").slice(0, 60),
    notes: String(body.notes || "").slice(0, 500),
    paints: Array.isArray(body.paints) ? body.paints.slice(0, 12).join(", ") : "",
    link: String(body.link || "").slice(0, 4000),
  };
  try {
    const r = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    return NextResponse.json({ ok: true, stored: r.ok });
  } catch {
    return NextResponse.json({ ok: true, stored: false });
  }
}
