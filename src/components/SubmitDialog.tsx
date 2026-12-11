"use client";

import { useState } from "react";
import { BRAND, SOURCES, TIERS, inr, priceFor, type ShoeSource, type TierId } from "@/lib/config";
import { encodeDesign, nearestSwatch, paintColors, PATTERNS, ZONES, type Design } from "@/lib/design";
import { addSubmission, newId } from "@/lib/storage";
import { downloadDataUrl } from "@/lib/exportPng";

interface Props {
  design: Design;
  name: string;
  tier: TierId;
  source: ShoeSource;
  setSource: (s: ShoeSource) => void;
  getPng: () => Promise<string | null>;
  onClose: () => void;
}

const SIZES = ["UK 3", "UK 4", "UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];

export default function SubmitDialog({ design, name, tier, source, setSource, getPng, onClose }: Props) {
  const [form, setForm] = useState({ fullName: "", phone: "", city: "", size: "UK 8", shoe: "", neededBy: "", notes: "" });
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [done, setDone] = useState<{ id: string; message: string; stored: boolean; png: string | null } | null>(null);

  const effectiveTier: TierId = source !== "byos" && tier === "accent" ? "core" : tier;
  const price = priceFor(tier, source);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const phoneOk = /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(form.phone.replace(/\s|-/g, ""));
  const valid = form.fullName.trim().length > 1 && phoneOk && form.city.trim() && agree && (source !== "byos" || form.shoe.trim());

  const submit = async () => {
    if (!valid) return;
    setBusy(true);
    setErr(null);
    const id = newId("Q");
    const link = `${window.location.origin}/d?d=${encodeDesign(design)}&q=${id}`;
    const paints = paintColors(design).map(nearestSwatch);
    const patterns = design.patterns
      .map((p) => `${PATTERNS.find((x) => x.id === p.type)?.label} on ${ZONES.find((z) => z.id === p.zone)?.label}`)
      .join(", ");
    const lines = [
      `Hi ${BRAND.name}! Quote request ${id}`,
      `Design: ${name} (${TIERS[effectiveTier].name} tier, est. ${inr(price)})`,
      `Shoe: ${SOURCES[source].short}${source === "byos" ? ` – ${form.shoe}` : ""}, ${form.size}`,
      `Paints: ${paints.join(", ") || "base colours"}`,
      patterns ? `Patterns: ${patterns}` : "",
      design.text.value ? `Text: "${design.text.value}" on ${design.text.zone}` : "",
      design.prompt ? `Idea: ${design.prompt}` : "",
      `Name: ${form.fullName}, ${form.city}`,
      form.neededBy ? `Needed by: ${form.neededBy}` : "",
      form.notes ? `Notes: ${form.notes}` : "",
      `View design: ${link}`,
    ].filter(Boolean);
    const message = lines.join("\n");

    let stored = false;
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          designName: name,
          tier: effectiveTier,
          source,
          estimate: price,
          link,
          paints,
          summary: message,
          contact: { name: form.fullName, phone: form.phone, city: form.city },
          size: form.size,
          shoe: form.shoe,
          neededBy: form.neededBy,
          notes: form.notes,
        }),
      });
      const j = await res.json().catch(() => ({}));
      stored = Boolean(j.stored);
    } catch {
      /* offline or not configured: WhatsApp handoff still works */
    }
    const png = await getPng().catch(() => null);
    addSubmission({ id, createdAt: Date.now(), summary: message, link });
    setDone({ id, message, stored, png });
    setBusy(false);
  };

  const waLink = (msg: string) => (BRAND.whatsapp ? `https://wa.me/${BRAND.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}` : null);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center" role="dialog" aria-modal="true">
      <div className="card max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-b-none p-5 sm:rounded-b-[1.25rem]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{done ? "Request created" : "Get your quote"}</p>
            <h3 className="mt-1 text-2xl font-black">{done ? `Quote ${done.id}` : name}</h3>
          </div>
          <button onClick={onClose} className="chip" aria-label="Close">✕</button>
        </div>

        {!done ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl bg-ink p-3 text-sm">
              <p>
                Estimated <b>{inr(price)}</b> · {TIERS[effectiveTier].name} tier
              </p>
              <p className="text-muted">An artist checks your design and confirms the final price within 24 hours. You pay only if you approve.</p>
            </div>
            <div>
              <p className="eyebrow">Shoe</p>
              <select className="field mt-2" value={source} onChange={(e) => setSource(e.target.value as ShoeSource)}>
                {(Object.keys(SOURCES) as ShoeSource[]).map((s) => (
                  <option key={s} value={s}>
                    {SOURCES[s].name} — {inr(priceFor(tier, s))}
                  </option>
                ))}
              </select>
            </div>
            {source === "byos" ? (
              <input className="field" placeholder="Your pair: brand, model, colour (e.g. Nike AF1 white)" value={form.shoe} onChange={set("shoe")} />
            ) : null}
            <div className="grid grid-cols-2 gap-3">
              <select className="field" value={form.size} onChange={set("size")} aria-label="Size">
                {SIZES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <input className="field" placeholder="City" value={form.city} onChange={set("city")} />
            </div>
            <input className="field" placeholder="Your name" value={form.fullName} onChange={set("fullName")} autoComplete="name" />
            <input className="field" placeholder="WhatsApp number (10 digits)" inputMode="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
            {form.phone && !phoneOk ? <p className="-mt-2 text-xs text-signal">Enter a valid Indian mobile number.</p> : null}
            <input className="field" placeholder="Needed by (optional), e.g. 14 Feb, birthday" value={form.neededBy} onChange={set("neededBy")} />
            <textarea className="field min-h-20" placeholder="Anything the artist should know? (optional)" value={form.notes} onChange={set("notes")} maxLength={500} />
            <label className="flex items-start gap-2 text-sm text-muted">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 accent-[#ff5a1f]" />
              <span>
                I agree to the <a href="/policies" target="_blank" className="underline">preview promise, refund and BYOS terms</a>, and I own or have rights to any image I uploaded.
              </span>
            </label>
            {err ? <p className="text-sm text-signal">{err}</p> : null}
            <button className="btn btn-primary w-full" disabled={!valid || busy} onClick={submit}>
              {busy ? "Sending…" : "Send for artist review"}
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-muted">
              {done.stored
                ? "We've received your request. "
                : ""}
              {BRAND.whatsapp
                ? "Tap below to send it to us on WhatsApp — that's where your artist-approved quote will arrive."
                : "Copy your request and send it to us — we'll reply with your artist-approved quote."}
            </p>
            {waLink(done.message) ? (
              <a className="btn btn-primary w-full" href={waLink(done.message)!} target="_blank" rel="noopener noreferrer">
                Send on WhatsApp
              </a>
            ) : null}
            <button
              className="btn btn-ghost w-full"
              onClick={async () => {
                await navigator.clipboard.writeText(done.message).catch(() => undefined);
              }}
            >
              Copy request text
            </button>
            {done.png ? (
              <button className="btn btn-ghost w-full" onClick={() => downloadDataUrl(done.png!, `${done.id}.png`)}>
                Download design image
              </button>
            ) : null}
            {BRAND.instagram ? (
              <a className="btn btn-ghost w-full" href={`https://instagram.com/${BRAND.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer">
                Or DM us on Instagram
              </a>
            ) : null}
            {BRAND.email ? (
              <a className="btn btn-ghost w-full" href={`mailto:${BRAND.email}?subject=${encodeURIComponent("Quote " + done.id)}&body=${encodeURIComponent(done.message)}`}>
                Or email it
              </a>
            ) : null}
            <pre className="max-h-40 overflow-auto whitespace-pre-wrap rounded-xl bg-ink p-3 text-xs text-muted">{done.message}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
