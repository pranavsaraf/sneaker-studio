import Link from "next/link";
import type { Metadata } from "next";
import Sneaker from "@/components/Sneaker";
import { DROP_001 } from "@/lib/drops";
import { TIERS, inr } from "@/lib/config";
import { encodeDesign } from "@/lib/design";

export const metadata: Metadata = { title: "Drop 001", description: "Twelve original custom sneaker designs, ready to remix and hand-paint." };

export default function DropsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-center gap-2">
        <span className="sticker bg-volt" style={{ ["--r" as string]: "-3deg" }}>drop 001</span>
        <span className="sticker bg-[var(--bubble)]" style={{ ["--r" as string]: "2deg" }}>12 originals</span>
      </div>
      <h1 className="display mt-6 text-6xl sm:text-8xl">
        The first <span className="chrome">drop.</span>
      </h1>
      <p className="mt-4 max-w-xl text-lg text-bone/80">
        Twelve original designs to wear as they are or remix in the studio. Every pair is hand-painted to order on your own sneakers or one of ours.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DROP_001.map((p, i) => (
          <article
            key={p.slug}
            className="pop-card flex flex-col overflow-hidden"
            style={{ background: p.bg, transform: `rotate(${[-0.6, 0.5, -0.4, 0.6][i % 4]}deg)` }}
          >
            <div className="px-3 pt-6">
              <Sneaker design={p.design} className="w-full" title={p.name} />
            </div>
            <div className="flex flex-1 flex-col gap-3 border-t-2 border-ink bg-bone p-4">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-black uppercase leading-tight tracking-tight">{p.name}</h2>
                <span className="shrink-0 rounded-full border-2 border-ink px-2 py-0.5 text-xs font-bold">{p.forWho}</span>
              </div>
              <p className="text-sm text-ink/70">{p.story}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                <p className="text-sm">
                  <span className="text-lg font-black">{inr(TIERS[p.tier].byosPrice)}</span>
                  <span className="text-ink/60"> on your pair</span>
                </p>
                <Link href={`/studio?d=${encodeDesign(p.design)}`} className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-bone hover:bg-signal hover:text-ink">
                  Make it mine →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-10 text-sm text-muted">Studio renders, not photos. Hand-painted pairs vary slightly — that&apos;s the point.</p>
    </div>
  );
}
