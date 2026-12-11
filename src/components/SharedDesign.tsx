"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Sneaker from "./Sneaker";
import { decodeDesign, estimateTier, nearestSwatch, paintColors } from "@/lib/design";
import { TIERS, inr } from "@/lib/config";

export default function SharedDesign() {
  const params = useSearchParams();
  const raw = params.get("d");
  const q = params.get("q");
  const design = decodeDesign(raw);
  if (!design) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="display text-5xl">Design not found</h1>
        <p className="mt-4 text-muted">This link looks broken. Start a fresh design instead.</p>
        <Link href="/studio" className="btn btn-primary mt-8">Open the studio</Link>
      </div>
    );
  }
  const { tier } = estimateTier(design);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="eyebrow">{q ? `Quote request ${q}` : "Shared design"}</p>
      <h1 className="display mt-3 text-5xl sm:text-6xl">Someone designed this</h1>
      <div className="shoe-stage mt-8 rounded-[2rem] p-4 sm:p-10">
        <Sneaker design={design} className="w-full" />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <p className="eyebrow">Paint list</p>
          <ul className="mt-3 space-y-2 text-sm">
            {paintColors(design).map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full border border-white/20" style={{ background: c }} />
                {nearestSwatch(c)} <span className="font-mono text-xs text-muted">{c}</span>
              </li>
            ))}
          </ul>
          {design.prompt ? <p className="mt-4 text-sm text-muted">Idea: “{design.prompt}”</p> : null}
        </div>
        <div className="card p-5">
          <p className="eyebrow">Suggested tier</p>
          <p className="mt-2 text-3xl font-black">{TIERS[tier].name}</p>
          <p className="text-sm text-muted">From {inr(TIERS[tier].byosPrice)} on your own pair</p>
          <Link href={`/studio?d=${raw}`} className="btn btn-primary mt-5 w-full">Remix this design →</Link>
        </div>
      </div>
    </div>
  );
}
