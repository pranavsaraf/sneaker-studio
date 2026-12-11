import Link from "next/link";
import Sneaker from "@/components/Sneaker";
import { PRESETS } from "@/lib/presets";
import { TIERS, SOURCES, priceFor, inr, type TierId } from "@/lib/config";
import { encodeDesign } from "@/lib/design";

const STEPS = [
  { n: "01", t: "Spill the idea", d: "Type the vibe, pick a mood, drop a reference pic. Names, dates, inside jokes — all welcome.", c: "var(--lilac)" },
  { n: "02", t: "See it in seconds", d: "Four concepts on a real sneaker template. Swap colours, patterns and text till it feels like you.", c: "var(--volt)" },
  { n: "03", t: "Artist checks it", d: "A real sneaker artist makes sure every detail can be painted, then locks your price within 24 hours.", c: "var(--bubble)" },
  { n: "04", t: "Hand-painted, 1 of 1", d: "Pay, send your pair or let us supply one. Painted, sealed, checked and at your door in about 2 weeks.", c: "var(--sky)" },
];

const FAQ = [
  {
    q: "Will the real pair look exactly like my preview?",
    a: "It'll match the layout, motifs and colour families you approve. It's hand-painted, so exact shades and fine lines vary a little — that's the charm. Anything that can't be painted gets changed in your quote before you pay, never after.",
  },
  {
    q: "Which sneakers can I send?",
    a: "New or lightly worn pairs in smooth leather, synthetic leather or canvas — clean, no cracks or peeling. Think AF1, Court Vision, Stan Smith, Converse, Vans and similar. We check every pair when it arrives.",
  },
  {
    q: "Will the paint come off?",
    a: "Nope. We use flexible leather paints and seal every pair with a finisher, so it handles everyday wear and wipe-cleaning. Paint on midsoles fades faster with use.",
  },
  {
    q: "Can you paint my favourite anime or team logo?",
    a: "We only paint original art — no copied characters, crests or brand logos. But ask for anime-style, comic-style or racing-style and we'll make something original that hits the same.",
  },
  {
    q: "How long does it take?",
    a: "Quote in 24 hours. Painting and checks take 7–10 days after payment, plus shipping. BYOS adds the time for your pair to reach the artist.",
  },
  {
    q: "Can I return a custom pair?",
    a: "Custom pairs can't be returned once painting starts. If there's a workmanship defect, message us within 7 days with photos and we'll fix or remake it.",
  },
];

const MARQUEE = ["1 of 1", "hand-painted", "bring your own pair", "instant preview", "artist-approved", "original art only", "made in india", "no two pairs alike"];

export default function Home() {
  const hero = PRESETS[0].design;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 md:grid-cols-[1.05fr_1fr] md:pt-16">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="sticker bg-volt" style={{ ["--r" as string]: "-3deg" }}>✦ hand-painted in india</span>
              <span className="sticker bg-[var(--bubble)]" style={{ ["--r" as string]: "2deg" }}>no two pairs alike</span>
            </div>
            <h1 className="display mt-6 text-[12.5vw] sm:text-7xl lg:text-8xl">
              Your imagination.
              <br />
              <span className="chrome">Your sneakers.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-bone/80">
              Type it. See it in seconds. Then a real artist hand-paints it on your kicks. Main-character energy, zero copy-paste.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/studio" className="btn btn-primary text-base shadow-[4px_4px_0_#f2efe9]">Create your sneakers →</Link>
              <Link href="#drops" className="btn btn-ghost">Steal a vibe</Link>
            </div>
            <p className="mt-5 text-sm text-muted">From {inr(TIERS.accent.byosPrice)} on your own pair · pay only after an artist approves your design</p>
          </div>

          <div className="relative aspect-[5/4]">
            <div className="blob absolute inset-[6%] bg-gradient-to-br from-[var(--lilac)] via-[var(--bubble)] to-[var(--signal)] opacity-90" />
            <div className="absolute inset-0 flex items-center">
              <Sneaker design={hero} className="float w-full drop-shadow-[0_30px_30px_rgba(0,0,0,0.45)]" title={`${PRESETS[0].name} concept`} shadow={false} />
            </div>
            <RoundBadge />
            <span className="sticker absolute bottom-[8%] left-[4%] bg-bone" style={{ ["--r" as string]: "-6deg" }}>concept · {PRESETS[0].name}</span>
            <span className="sticker absolute right-[2%] top-[10%] bg-volt" style={{ ["--r" as string]: "8deg" }}>1 of 1</span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="tilt-strip -mx-4 overflow-hidden border-y-2 border-ink bg-volt py-3 text-ink">
        <div className="marquee text-lg font-black uppercase tracking-tight">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10">
              {MARQUEE.map((t) => (
                <span key={t + k} className="flex items-center gap-10">
                  {t} <span>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <p className="eyebrow">How it works</p>
        <h2 className="display mt-3 text-5xl sm:text-7xl">
          4 steps. <span className="outline-text">Zero stress.</span>
        </h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.n} className="pop-card p-6" style={{ background: s.c, transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)` }}>
              <p className="text-6xl font-black leading-none" style={{ WebkitTextStroke: "2px #0b0b0c", color: "transparent" }}>{s.n}</p>
              <p className="mt-6 text-xl font-black">{s.t}</p>
              <p className="mt-2 text-sm font-medium text-ink/75">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="drops" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Studio concepts</p>
            <h2 className="display mt-3 text-5xl sm:text-7xl">Steal this vibe</h2>
          </div>
          <Link href="/drops" className="hidden text-sm text-muted hover:text-bone sm:block">See all of Drop 001 →</Link>
        </div>
        <p className="mt-3 max-w-xl text-sm text-muted">Made in our studio, not photos. Tap one, remix it, make it yours.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((p, i) => (
            <Link key={p.name} href={`/studio?d=${encodeDesign(p.design)}`} className="pop-card group overflow-hidden" style={{ background: p.bg, transform: `rotate(${[-0.7, 0.5, -0.4, 0.6, -0.5, 0.7][i]}deg)` }}>
              <div className="relative px-3 pt-6">
                <Sneaker design={p.design} className="w-full transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-[1.04]" title={p.name} />
              </div>
              <div className="flex items-center justify-between gap-3 border-t-2 border-ink bg-bone px-4 py-3">
                <div>
                  <p className="font-black uppercase tracking-tight">{p.name}</p>
                  <p className="text-xs text-ink/60">{p.tags.map((t) => `#${t.replace(/\s/g, "")}`).join("  ")}</p>
                </div>
                <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-bone group-hover:bg-signal group-hover:text-ink">Remix →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-10 text-center">
        <Link href="/drops" className="btn btn-ghost">See all 12 in Drop 001 →</Link>
      </div>

      {/* PRICING */}
      <section className="mx-auto max-w-6xl px-4 py-24" id="pricing">
        <p className="eyebrow">Pricing</p>
        <h2 className="display mt-3 text-5xl sm:text-7xl">
          Pay for the art,
          <br />
          <span className="outline-text">not the hype.</span>
        </h2>
        <p className="mt-4 max-w-xl text-muted">The studio suggests a tier from your design. Your final price comes in the artist-approved quote — before you pay a rupee.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {(Object.keys(TIERS) as TierId[]).map((id) => {
            const t = TIERS[id];
            const hot = id === "core";
            return (
              <div key={id} className={`relative rounded-[1.5rem] border-2 p-6 ${hot ? "border-ink bg-bone text-ink shadow-[6px_6px_0_var(--signal)]" : "border-white/15 bg-ink-2"}`}>
                {hot ? <span className="sticker absolute -top-4 right-5 bg-signal" style={{ ["--r" as string]: "5deg" }}>most picked 🔥</span> : null}
                <p className="text-2xl font-black uppercase">{t.name}</p>
                <p className={`mt-1 text-sm ${hot ? "text-ink/70" : "text-muted"}`}>{t.blurb}</p>
                <p className="mt-6 text-5xl font-black tracking-tight">{inr(t.byosPrice)}</p>
                <p className={`text-sm ${hot ? "text-ink/70" : "text-muted"}`}>on your own pair</p>
                <ul className="mt-6 space-y-2 text-sm">
                  <li>✦ {t.limits}</li>
                  <li>✦ Artist-approved before you pay</li>
                  <li>✦ Sealed, checked, shipped</li>
                  <li className={hot ? "text-ink/70" : "text-muted"}>
                    {id === "accent"
                      ? "With a supplied pair: starts at Core"
                      : `Our white pair ${inr(priceFor(id, "unbranded"))} · Nike Court Vision Low ${inr(priceFor(id, "nike"))}`}
                  </li>
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* BYOS */}
      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="pop-card grid gap-8 overflow-hidden bg-[var(--lilac)] p-8 md:grid-cols-2 md:p-12" style={{ transform: "none" }}>
          <div>
            <span className="sticker bg-bone" style={{ ["--r" as string]: "-3deg" }}>BYOS · bring your own sneakers</span>
            <h2 className="display mt-5 text-5xl sm:text-6xl">Old pair.<br />New era.</h2>
            <p className="mt-4 font-medium text-ink/75">
              Got clean white kicks sitting in the cupboard? Send them in and pay only for the art. We sort pickup, paint, seal and send them back looking brand new-new.
            </p>
            <Link href="/how-it-works#byos" className="btn mt-6 bg-ink text-bone">Does my pair qualify? →</Link>
          </div>
          <ul className="grid gap-3 self-center text-sm">
            {[SOURCES.byos, SOURCES.unbranded, SOURCES.nike].map((s) => (
              <li key={s.name} className="rounded-2xl border-2 border-ink bg-bone p-4">
                <p className="font-black">{s.name}</p>
                <p className="text-ink/70">{s.addOn ? `+${inr(s.addOn)} · ` : "Art price only · "}{s.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-24">
        <p className="eyebrow">FAQ</p>
        <h2 className="display mt-3 text-5xl sm:text-6xl">Real talk</h2>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-ink transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-gradient-to-br from-[var(--signal)] via-[var(--bubble)] to-[var(--lilac)] p-10 text-ink shadow-[8px_8px_0_var(--volt)] md:p-16">
          <span className="sticker absolute right-6 top-6 hidden bg-volt sm:inline-flex" style={{ ["--r" as string]: "8deg" }}>takes 2 min</span>
          <h2 className="display text-6xl sm:text-8xl">Create your<br />sneakers.</h2>
          <p className="mt-4 max-w-md font-semibold">No sign-up. No payment until an artist approves your design. Just vibes.</p>
          <Link href="/studio" className="btn mt-8 bg-ink text-bone hover:bg-ink-3">Open the studio →</Link>
        </div>
      </section>
    </>
  );
}

function RoundBadge() {
  const text = "design it • see it • we paint it • ";
  return (
    <div className="absolute -top-2 left-[2%] h-24 w-24 sm:h-28 sm:w-28">
      <svg viewBox="0 0 120 120" className="spin-slow h-full w-full">
        <defs>
          <path id="circ" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="#0b0b0c" />
        <text fill="#f2efe9" fontSize="12.5" fontWeight="800" textLength="286" lengthAdjust="spacing">
          <textPath href="#circ">{text.toUpperCase()}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-2xl text-volt">✦</span>
    </div>
  );
}
