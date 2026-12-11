import Link from "next/link";
import type { Metadata } from "next";
import { SOURCES, TIERS, inr, priceFor } from "@/lib/config";

export const metadata: Metadata = { title: "How it works & BYOS", description: "How custom sneaker orders work, and which pairs you can send us." };

const FLOW = [
  ["Design", "Use the studio to describe your idea, generate concepts and fine-tune colours, patterns and text. Save or share as many versions as you like."],
  ["Request a quote", "Send your design with your size and whether you'll send your own pair. It's free and doesn't commit you to anything."],
  ["Artist review (within 24 h)", "A sneaker artist checks that every element can be painted on your shoe, suggests changes if needed and confirms a fixed price."],
  ["Approve & pay", "Happy with the quote? Pay online through a secure payment link. Nothing is painted before this step."],
  ["Shoe to the artist", "BYOS: we send you a pickup booking for your pair. Supplied: we buy a new pair in your size and ship it straight to the artist."],
  ["Painting & sealing (7–10 days)", "Surface prep, hand-painting in flexible leather paint, drying, and a protective finishing coat."],
  ["Quality check", "We review photos and video of the finished pair against your approved design before it ships."],
  ["Delivered", "Your pair arrives with care instructions. Show it off and tag us."],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="eyebrow">How it works</p>
      <h1 className="display mt-3 text-5xl sm:text-7xl">Idea to doorstep</h1>
      <ol className="mt-10 space-y-3">
        {FLOW.map(([t, d], i) => (
          <li key={t} className="card flex gap-5 p-5">
            <span className="font-mono text-signal">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="font-bold">{t}</p>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </div>
          </li>
        ))}
      </ol>

      <section id="byos" className="mt-20 scroll-mt-20">
        <p className="eyebrow">BYOS · Bring your own sneakers</p>
        <h2 className="display mt-3 text-4xl sm:text-6xl">Which pairs qualify</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="card p-6">
            <p className="font-bold text-volt">Good to go</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>✓ New or lightly worn pairs</li>
              <li>✓ Smooth leather or synthetic leather (AF1, Court Vision, Stan Smith style)</li>
              <li>✓ Canvas (Converse, Vans style)</li>
              <li>✓ Clean, dry and odour-free</li>
              <li>✓ White, cream or light base colours work best</li>
            </ul>
          </div>
          <div className="card p-6">
            <p className="font-bold text-signal">Not suitable</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>✕ Cracked, peeling or heavily creased uppers</li>
              <li>✕ Suede, nubuck, mesh-heavy or knit running shoes</li>
              <li>✕ Pairs with tears, sole separation or stains that won&apos;t clean</li>
              <li>✕ Counterfeit pairs</li>
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted">
          Every pair is inspected on arrival. If it isn&apos;t suitable we&apos;ll show you photos, return it at shipping cost and refund the rest of your payment.
        </p>
      </section>

      <section className="mt-20">
        <p className="eyebrow">Pricing</p>
        <h2 className="display mt-3 text-4xl sm:text-5xl">What it costs</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">Tier</th>
                {Object.values(SOURCES).map((s) => (
                  <th key={s.short} className="py-3 pr-4 font-medium">{s.short}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(Object.keys(TIERS) as (keyof typeof TIERS)[]).map((t) => (
                <tr key={t} className="border-t border-white/10">
                  <td className="py-3 pr-4">
                    <b>{TIERS[t].name}</b>
                    <div className="text-xs text-muted">{TIERS[t].limits}</div>
                  </td>
                  <td className="py-3 pr-4 font-mono">{inr(priceFor(t, "byos"))}</td>
                  <td className="py-3 pr-4 font-mono">{t === "accent" ? "—" : inr(priceFor(t, "unbranded"))}</td>
                  <td className="py-3 pr-4 font-mono">{t === "accent" ? "—" : inr(priceFor(t, "nike"))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">Prices include painting, sealing, packaging and shipping within India. Final price is confirmed in your quote.</p>
      </section>

      <div className="mt-16 text-center">
        <Link href="/studio" className="btn btn-primary">Start designing →</Link>
      </div>
    </div>
  );
}
