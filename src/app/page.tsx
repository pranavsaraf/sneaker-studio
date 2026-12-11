import Link from "next/link";
import Sneaker from "@/components/Sneaker";
import { PRESETS } from "@/lib/presets";
import { TIERS, SOURCES, priceFor, inr, type TierId } from "@/lib/config";
import { encodeDesign } from "@/lib/design";

const STEPS = [
  { n: "01", t: "Describe it", d: "Type your idea, pick a vibe, drop a reference picture. Names, dates, colours, a mood." },
  { n: "02", t: "See it in seconds", d: "Get four concepts on a real sneaker template. Tweak colours, patterns and text until it's yours." },
  { n: "03", t: "Artist approves", d: "A sneaker artist checks every detail can be painted and sends your final price within 24 hours." },
  { n: "04", t: "Hand-painted", d: "Pay, ship us your pair or let us supply one. Painted, sealed, checked and delivered in about 2 weeks." },
];

const FAQ = [
  {
    q: "Will the real pair look exactly like the preview?",
    a: "It will match the layout, motifs and colour families you approve. Because every pair is hand-painted, exact shades and fine lines vary slightly. Anything that can't be painted is changed in your quote before you pay — never after.",
  },
  {
    q: "Which sneakers can I send?",
    a: "New or lightly worn pairs in smooth leather, synthetic leather or canvas, clean and without cracks or peeling. Think Air Force 1, Court Vision, Stan Smith, Converse, Vans and similar. Very worn pairs don't hold paint well, so we check every pair on arrival.",
  },
  {
    q: "Is the paint permanent?",
    a: "We use professional flexible leather paints and seal every pair with a finisher, so the artwork handles normal wear and wipe-cleaning. Paint on midsoles and outsoles fades faster with use.",
  },
  {
    q: "Can you paint my favourite anime or team logo?",
    a: "We only paint original art. You can ask for anime-style, comic-style or racing-style designs, and we'll create something original in that spirit — no copied characters, crests or brand logos.",
  },
  {
    q: "How long does it take?",
    a: "Quote within 24 hours. After payment, painting and quality checks take 7–10 days, plus shipping. BYOS orders add the time for your pair to reach the artist.",
  },
  {
    q: "Can I return a custom pair?",
    a: "Custom pairs can't be returned once painting starts. If there's a workmanship defect, tell us within 7 days with photos and we'll repair or remake it.",
  },
];

export default function Home() {
  const hero = PRESETS[0].design;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pt-10 pb-6 md:grid-cols-[1.05fr_1fr] md:pt-20">
          <div>
            <p className="eyebrow">Custom sneakers · Hand-painted in India</p>
            <h1 className="display mt-4 text-[12.5vw] sm:text-7xl md:text-7xl lg:text-8xl">
              Your imagination.
              <br />
              <span className="text-signal">Your sneakers.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-bone/80">
              Design a pair in minutes, see it instantly, and get it hand-painted by a real sneaker artist. Send your own pair or let us supply one.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/studio" className="btn btn-primary text-base">Create your sneakers →</Link>
              <Link href="/how-it-works" className="btn btn-ghost">How it works</Link>
            </div>
            <p className="mt-5 text-sm text-muted">From {inr(TIERS.accent.byosPrice)} on your own pair · No payment until an artist approves your design</p>
          </div>
          <div className="shoe-stage relative rounded-[2rem] p-4 sm:p-8">
            <Sneaker design={hero} className="float w-full drop-shadow-2xl" title={`${PRESETS[0].name} concept`} />
            <div className="absolute bottom-4 left-5 eyebrow !text-bone/60">Concept · {PRESETS[0].name}</div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-white/5 py-4">
        <div className="marquee eyebrow !text-bone/70">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-12">
              {["Bring your own pair", "Instant preview", "Artist-approved", "Hand-painted", "Sealed & checked", "Original art only", "Shipped across India"].map((t) => (
                <span key={t + k}>✦ {t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="eyebrow">How it works</p>
        <h2 className="display mt-3 text-4xl sm:text-6xl">From idea to feet<br />in four moves</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="card p-6">
              <p className="font-mono text-signal">{s.n}</p>
              <p className="mt-3 text-xl font-bold">{s.t}</p>
              <p className="mt-2 text-sm text-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Made in the studio</p>
            <h2 className="display mt-3 text-4xl sm:text-6xl">Start from a concept</h2>
          </div>
          <Link href="/studio" className="hidden text-sm text-muted hover:text-bone sm:block">Open studio →</Link>
        </div>
        <p className="mt-3 max-w-xl text-sm text-muted">These are studio concepts, not photos. Tap one to remix it — change colours, patterns, add your name.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((p) => (
            <Link key={p.name} href={`/studio?d=${encodeDesign(p.design)}`} className="card group overflow-hidden">
              <div className="shoe-stage p-4">
                <Sneaker design={p.design} className="w-full transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-[1.03]" title={p.name} />
              </div>
              <div className="flex items-center justify-between p-4">
                <span className="font-bold">{p.name}</span>
                <span className="text-sm text-muted group-hover:text-signal">Remix →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-6xl px-4 py-20" id="pricing">
        <p className="eyebrow">Pricing</p>
        <h2 className="display mt-3 text-4xl sm:text-6xl">Pay for the art,<br />not the hype</h2>
        <p className="mt-4 max-w-xl text-muted">The studio suggests a tier from your design. Your final price comes in the artist-approved quote, before you pay anything.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {(Object.keys(TIERS) as TierId[]).map((id) => {
            const t = TIERS[id];
            return (
              <div key={id} className={`card p-6 ${id === "core" ? "ring-2 ring-signal" : ""}`}>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold">{t.name}</p>
                  {id === "core" ? <span className="chip !border-signal text-signal">Most popular</span> : null}
                </div>
                <p className="mt-1 text-sm text-muted">{t.blurb}</p>
                <p className="mt-6 text-4xl font-black">{inr(t.byosPrice)}</p>
                <p className="text-sm text-muted">on your own pair</p>
                <ul className="mt-6 space-y-2 text-sm">
                  <li>✓ {t.limits}</li>
                  <li>✓ Artist-approved before payment</li>
                  <li>✓ Sealed, quality-checked, shipped</li>
                  <li className="text-muted">
                    {id === "accent"
                      ? "With a supplied pair: starts at Core"
                      : `With our white pair: ${inr(priceFor(id, "unbranded"))} · Nike Court Vision Low: ${inr(priceFor(id, "nike"))}`}
                  </li>
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* BYOS */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="card grid gap-8 overflow-hidden p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="eyebrow">BYOS · Bring your own sneakers</p>
            <h2 className="display mt-3 text-4xl sm:text-5xl">Your pair.<br />Second life.</h2>
            <p className="mt-4 text-muted">
              Already own a clean pair of white kicks? Send them to us and pay only for the artwork. We arrange pickup, paint, seal and send them back.
            </p>
            <Link href="/how-it-works#byos" className="btn btn-ghost mt-6">What pairs qualify →</Link>
          </div>
          <ul className="grid gap-3 self-center text-sm">
            {[SOURCES.byos, SOURCES.unbranded, SOURCES.nike].map((s) => (
              <li key={s.name} className="rounded-xl border border-white/10 p-4">
                <p className="font-bold">{s.name}</p>
                <p className="text-muted">{s.addOn ? `+${inr(s.addOn)} · ` : "Artwork price only · "}{s.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20">
        <p className="eyebrow">Questions</p>
        <h2 className="display mt-3 text-4xl sm:text-5xl">Good to know</h2>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {f.q}
                <span className="text-signal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="rounded-[2rem] bg-signal p-10 text-ink md:p-16">
          <h2 className="display text-5xl sm:text-7xl">Create your<br />sneakers.</h2>
          <p className="mt-4 max-w-md font-medium">It takes about two minutes to design a pair. No sign-up, no payment until an artist approves it.</p>
          <Link href="/studio" className="btn mt-8 bg-ink text-bone hover:bg-ink-3">Open the studio →</Link>
        </div>
      </section>
    </>
  );
}
