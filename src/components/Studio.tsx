"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Sneaker from "./Sneaker";
import SubmitDialog from "./SubmitDialog";
import {
  COLOR_PARTS,
  DEFAULT_DESIGN,
  PAINT_SWATCHES,
  PATTERNS,
  ZONES,
  decodeDesign,
  encodeDesign,
  estimateTier,
  extractPalette,
  filterPrompt,
  generateConcepts,
  nearestSwatch,
  paintColors,
  type ColorPart,
  type Concept,
  type Design,
  type PatternLayer,
  type PatternType,
  type TextFont,
  type TextZone,
} from "@/lib/design";
import { SOURCES, TIERS, inr, priceFor, type ShoeSource } from "@/lib/config";
import { saveDesign } from "@/lib/storage";
import { downloadDataUrl, svgToPngDataUrl } from "@/lib/exportPng";

type Tab = "idea" | "colours" | "patterns" | "text" | "base";
const TABS: { id: Tab; label: string }[] = [
  { id: "idea", label: "✦ Idea" },
  { id: "colours", label: "Colours" },
  { id: "patterns", label: "Patterns" },
  { id: "text", label: "Text" },
  { id: "base", label: "Base & price" },
];

const STYLES = ["Minimal", "Graffiti", "Floral", "Anime-style", "Desi / wedding", "Space", "Ocean", "Racing", "Geometric", "Skate retro", "Couple / love", "Fire"];
const AI_RENDER = process.env.NEXT_PUBLIC_AI_RENDER === "1";
const BACKDROPS = [
  { id: "night", label: "Night", css: "" },
  { id: "lilac", label: "Lilac", css: "linear-gradient(135deg,#c7b8ff,#ff8fd0)" },
  { id: "butter", label: "Butter", css: "linear-gradient(135deg,#ffe27a,#ffb36b)" },
  { id: "mint", label: "Mint", css: "linear-gradient(135deg,#9ef0c8,#8fd3ff)" },
  { id: "volt", label: "Volt", css: "linear-gradient(135deg,#d7ff3a,#9ef0c8)" },
  { id: "sunset", label: "Sunset", css: "linear-gradient(135deg,#ff5a1f,#ff8fd0 55%,#c7b8ff)" },
];

export default function Studio() {
  const params = useSearchParams();
  const initial = useMemo(() => decodeDesign(params.get("d")) || structuredClone(DEFAULT_DESIGN), [params]);
  const [history, setHistory] = useState<Design[]>([initial]);
  const [pos, setPos] = useState(0);
  const design = history[pos];
  const [tab, setTab] = useState<Tab>("idea");
  const [part, setPart] = useState<ColorPart>("upper");
  const [source, setSource] = useState<ShoeSource>("byos");
  const [name, setName] = useState("My pair");
  const [savedId, setSavedId] = useState<string | undefined>(params.get("id") || undefined);
  const [toast, setToast] = useState<string | null>(null);
  const [submitOpen, setSubmitOpen] = useState(false);
  const svgWrap = useRef<HTMLDivElement>(null);
  const [backdrop, setBackdrop] = useState(BACKDROPS[0]);

  // idea tab state
  const [prompt, setPrompt] = useState(initial.prompt || "");
  const [style, setStyle] = useState<string>("");
  const [refPalette, setRefPalette] = useState<string[]>([]);
  const [refPreview, setRefPreview] = useState<string | null>(null);
  const [ideaText, setIdeaText] = useState("");
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [nonce, setNonce] = useState(0);
  const [filterNote, setFilterNote] = useState<string | null>(null);
  const [aiImage, setAiImage] = useState<string | null>(null);
  const [aiBusy, setAiBusy] = useState(false);

  const commit = useCallback(
    (next: Design | ((d: Design) => Design)) => {
      const cur = history[pos];
      const n = typeof next === "function" ? next(structuredClone(cur)) : next;
      const capped = [...history.slice(0, pos + 1), n].slice(-60);
      setHistory(capped);
      setPos(capped.length - 1);
    },
    [history, pos],
  );

  const undo = () => setPos((p) => Math.max(0, p - 1));
  const redo = () => setPos((p) => Math.min(history.length - 1, p + 1));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "z") return;
      const el = e.target as HTMLElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      e.preventDefault();
      if (e.shiftKey) setPos((p) => Math.min(history.length - 1, p + 1));
      else setPos((p) => Math.max(0, p - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [history.length]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const { tier, reasons } = estimateTier(design);
  const price = priceFor(tier, source);
  const paints = paintColors(design);

  // ---------- actions ----------
  const runIdea = (bump = true) => {
    const { clean, removed } = filterPrompt(prompt);
    setFilterNote(
      removed.length
        ? `We paint original art only, so we turned “${removed.join(", ")}” into an original ${clean.match(/(anime|comic|cartoon|racing|sports)-style/)?.[0] || "style"} concept.`
        : null,
    );
    const n = bump ? nonce + 1 : nonce;
    setNonce(n);
    const list = generateConcepts({
      prompt: clean || style || "street",
      style,
      referencePalette: refPalette,
      model: design.model,
      text: ideaText.trim() || undefined,
      nonce: n,
    });
    setConcepts(list);
  };

  const onRef = async (f: File | undefined) => {
    if (!f) return;
    if (f.size > 8 * 1024 * 1024) {
      setToast("Image too large (max 8 MB)");
      return;
    }
    setRefPreview(URL.createObjectURL(f));
    const pal = await extractPalette(f).catch(() => []);
    setRefPalette(pal);
  };

  const setColor = (hex: string) =>
    commit((d) => {
      d.colors[part] = hex;
      if (part === "upper") {
        // painting the whole upper recolours the main panels too
        d.colors.quarter = hex;
        d.colors.toe = hex;
        d.colors.tongue = hex;
      }
      return d;
    });

  const svgEl = () => svgWrap.current?.querySelector("svg") as SVGSVGElement | null;

  const onSave = () => {
    const item = saveDesign({ ...design, prompt }, name, savedId);
    setSavedId(item.id);
    setToast("Saved to My designs");
  };

  const shareUrl = () => `${window.location.origin}/d?d=${encodeDesign({ ...design, prompt })}`;

  const onShare = async () => {
    const url = shareUrl();
    try {
      if (navigator.share) await navigator.share({ title: name, text: "Check out the sneakers I designed", url });
      else {
        await navigator.clipboard.writeText(url);
        setToast("Link copied");
      }
    } catch {
      /* share cancelled */
    }
  };

  const onDownload = async () => {
    const el = svgEl();
    if (!el) return;
    const png = await svgToPngDataUrl(el);
    downloadDataUrl(png, `${name.replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "sneaker"}.png`);
  };

  const onAiRender = async () => {
    const el = svgEl();
    if (!el) return;
    setAiBusy(true);
    setAiImage(null);
    try {
      const png = await svgToPngDataUrl(el, 1024, "#ffffff");
      const res = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: png, prompt: filterPrompt(prompt).clean }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Render failed");
      setAiImage(j.image);
    } catch (e) {
      setToast(e instanceof Error ? e.message : "Render failed");
    } finally {
      setAiBusy(false);
    }
  };

  // ---------- UI ----------
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] px-0 pb-28 sm:px-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:pb-10 lg:pt-6">
      {/* STAGE */}
      <section className="lg:col-start-1 lg:row-start-1">
        <div className="shoe-stage relative sm:rounded-[1.5rem] px-2 pt-12 pb-4 sm:px-6 sm:border-2 sm:border-ink" style={backdrop.css ? { background: backdrop.css } : undefined}>
          <div className="absolute left-3 top-3 right-3 flex items-center justify-between gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 40))}
              className={`w-28 sm:w-40 bg-transparent text-sm font-black outline-none focus:underline ${backdrop.css ? "text-ink" : ""}`}
              aria-label="Design name"
            />
            <div className="flex gap-1">
              <button className={`chip !px-2.5 ${backdrop.css ? "!border-ink/40 text-ink" : ""}`} onClick={undo} disabled={pos === 0} aria-label="Undo">↶</button>
              <button className={`chip !px-2.5 ${backdrop.css ? "!border-ink/40 text-ink" : ""}`} onClick={redo} disabled={pos >= history.length - 1} aria-label="Redo">↷</button>
              <button
                className={`chip !px-2.5 ${backdrop.css ? "!border-ink/40 text-ink" : ""}`}
                onClick={() => {
                  commit(structuredClone(DEFAULT_DESIGN));
                  setConcepts([]);
                }}
              >
                <span aria-hidden>↺</span>
                <span className="sr-only sm:not-sr-only sm:ml-1">Reset</span>
              </button>
            </div>
          </div>
          <div ref={svgWrap}>
            <Sneaker design={design} className="w-full" highlight={tab === "colours" ? part : null} onZoneClick={(z) => { setPart(z); setTab("colours"); }} />
          </div>
          <div className="mt-1 flex items-center justify-between gap-2">
            <div className="flex gap-1.5" role="radiogroup" aria-label="Backdrop">
              {BACKDROPS.map((b) => (
                <button
                  key={b.id}
                  role="radio"
                  aria-checked={backdrop.id === b.id}
                  aria-label={`${b.label} backdrop`}
                  title={`${b.label} backdrop`}
                  onClick={() => setBackdrop(b)}
                  className={`h-6 w-6 rounded-full border-2 ${backdrop.id === b.id ? "border-bone scale-110" : "border-black/40"}`}
                  style={{ background: b.css || "#17161b" }}
                />
              ))}
            </div>
            <p className={`text-right text-[11px] ${backdrop.css ? "text-ink/70" : "text-muted"}`}>Tap a panel to colour it</p>
          </div>
        </div>
      </section>

      {/* SUMMARY */}
      <section className="order-3 lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start">
        <div className="card mx-3 mt-6 p-4 sm:mx-0 lg:mt-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Estimated price</p>
              <p className="text-3xl font-black">{inr(price)}</p>
              <p className="text-xs text-muted">
                {TIERS[source !== "byos" && tier === "accent" ? "core" : tier].name} tier · {SOURCES[source].short} · {reasons.join(", ")}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-ghost !px-3 !py-2 text-sm" onClick={onSave}>Save</button>
              <button className="btn btn-ghost !px-3 !py-2 text-sm" onClick={onShare}>Share</button>
              <button className="btn btn-ghost !px-3 !py-2 text-sm" onClick={onDownload}>PNG</button>
            </div>
          </div>
          {paints.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {paints.map((c) => (
                <span key={c} className="flex items-center gap-1.5 rounded-full bg-ink px-2 py-1 text-xs">
                  <span className="h-3 w-3 rounded-full border border-white/20" style={{ background: c }} />
                  {nearestSwatch(c)}
                </span>
              ))}
            </div>
          ) : null}
          <button className="btn btn-primary mt-4 w-full shadow-[4px_4px_0_#f2efe9]" onClick={() => setSubmitOpen(true)}>
            Lock it in — get my quote ✦
          </button>
          <p className="mt-2 text-center text-xs text-muted">Free · No payment until you approve the final quote</p>
        </div>
      </section>

      {/* CONTROLS */}
      <section className="order-2 mt-2 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mt-0">
        <div className="sticky top-14 z-20 -mx-0 flex gap-2 overflow-x-auto bg-ink/90 px-3 py-3 backdrop-blur sm:px-0">
          {TABS.map((t) => (
            <button key={t.id} className="chip" data-on={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="px-3 sm:px-0">
          {tab === "idea" && (
            <div className="space-y-5">
              <div>
                <label className="eyebrow" htmlFor="prompt">Describe your idea</label>
                <textarea
                  id="prompt"
                  className="field mt-2 min-h-24"
                  placeholder="e.g. black and purple night sky with tiny stars, lowkey classy"
                  value={prompt}
                  maxLength={240}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>
              <div>
                <p className="eyebrow">Pick a vibe</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {STYLES.map((s) => (
                    <button key={s} className="chip" data-on={style === s} onClick={() => setStyle(style === s ? "" : s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="eyebrow">Reference image (optional)</p>
                  <label className="field mt-2 flex cursor-pointer items-center gap-3 text-sm text-muted">
                    {refPreview ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={refPreview} alt="Reference" className="h-10 w-10 rounded object-cover" />
                    ) : (
                      <span className="text-xl">＋</span>
                    )}
                    <span>{refPreview ? "Change image" : "Upload a photo or mood image"}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => onRef(e.target.files?.[0])} />
                  </label>
                  {refPalette.length ? (
                    <div className="mt-2 flex items-center gap-1">
                      <span className="text-xs text-muted">Colours found:</span>
                      {refPalette.map((c) => (
                        <span key={c} className="h-4 w-4 rounded-full border border-white/20" style={{ background: c }} title={nearestSwatch(c)} />
                      ))}
                    </div>
                  ) : null}
                </div>
                <div>
                  <label className="eyebrow" htmlFor="ideaText">Name or date (optional)</label>
                  <input id="ideaText" className="field mt-2" maxLength={18} placeholder="e.g. AARAV or 14.02.27" value={ideaText} onChange={(e) => setIdeaText(e.target.value)} />
                </div>
              </div>
              <button className="btn btn-primary w-full" onClick={() => runIdea(true)} disabled={!prompt.trim() && !style && !refPalette.length}>
                {concepts.length ? "Cook 4 more ✦" : "Generate 4 concepts ✦"}
              </button>
              {filterNote ? <p className="rounded-xl border border-signal/40 bg-signal/10 p-3 text-sm">{filterNote}</p> : null}
              {concepts.length ? (
                <div className="grid grid-cols-2 gap-3">
                  {concepts.map((c, i) => (
                    <button
                      key={i}
                      className="card overflow-hidden text-left transition hover:border-signal"
                      onClick={() => {
                        commit(structuredClone(c.design));
                        setToast(`Applied “${c.title}” — fine-tune it in the other tabs`);
                      }}
                    >
                      <div className="shoe-stage p-1">
                        <Sneaker design={c.design} className="w-full" />
                      </div>
                      <div className="p-3">
                        <p className="text-sm font-bold">{c.title}</p>
                        <p className="line-clamp-2 text-xs text-muted">{c.note}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted">The studio turns your words, vibe and reference colours into four paintable concepts. Pick one, then tweak it.</p>
              )}
              {AI_RENDER ? (
                <div className="card p-4">
                  <p className="font-bold">Photo-real render (beta)</p>
                  <p className="text-sm text-muted">Turns your current design into a realistic product shot with AI. Artists paint from the flat design above.</p>
                  <button className="btn btn-ghost mt-3" onClick={onAiRender} disabled={aiBusy}>{aiBusy ? "Rendering…" : "Render my design"}</button>
                  {aiImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={aiImage} alt="AI render of your design" className="mt-3 w-full rounded-xl" />
                  ) : null}
                </div>
              ) : null}
            </div>
          )}

          {tab === "colours" && (
            <div className="space-y-5">
              <div>
                <p className="eyebrow">Panel</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {COLOR_PARTS.map((p) => (
                    <button key={p.id} className="chip flex items-center gap-1.5" data-on={part === p.id} onClick={() => setPart(p.id)}>
                      <span className="h-3 w-3 rounded-full border border-black/20" style={{ background: design.colors[p.id] }} />
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <Swatches value={design.colors[part]} onPick={setColor} />
              <p className="text-xs text-muted">Swatches are real paint colours our artists stock. Custom colours are matched to the nearest paint.</p>
            </div>
          )}

          {tab === "patterns" && (
            <PatternsPanel
              layers={design.patterns}
              onChange={(layers) => commit((d) => ({ ...d, patterns: layers }))}
            />
          )}

          {tab === "text" && (
            <div className="space-y-5">
              <div>
                <label className="eyebrow" htmlFor="txt">Name, number or date</label>
                <input
                  id="txt"
                  className="field mt-2"
                  maxLength={18}
                  placeholder="Up to 18 characters"
                  value={design.text.value}
                  onChange={(e) => commit((d) => ({ ...d, text: { ...d.text, value: e.target.value } }))}
                />
              </div>
              <div>
                <p className="eyebrow">Where</p>
                <div className="mt-2 flex gap-2">
                  {(["side", "heel", "toe"] as TextZone[]).map((z) => (
                    <button key={z} className="chip capitalize" data-on={design.text.zone === z} onClick={() => commit((d) => ({ ...d, text: { ...d.text, zone: z } }))}>
                      {z}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="eyebrow">Lettering</p>
                <div className="mt-2 flex gap-2">
                  {(["block", "script", "mono"] as TextFont[]).map((f) => (
                    <button key={f} className="chip capitalize" data-on={design.text.font === f} onClick={() => commit((d) => ({ ...d, text: { ...d.text, font: f } }))}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <Swatches value={design.text.color} onPick={(c) => commit((d) => ({ ...d, text: { ...d.text, color: c } }))} />
            </div>
          )}

          {tab === "base" && (
            <div className="space-y-5">
              <div>
                <p className="eyebrow">Silhouette</p>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {(["low", "high"] as const).map((m) => (
                    <button key={m} className={`card p-2 text-left ${design.model === m ? "ring-2 ring-signal" : ""}`} onClick={() => commit((d) => ({ ...d, model: m }))}>
                      <Sneaker design={{ ...design, model: m }} className="w-full" />
                      <p className="px-2 pb-1 text-sm font-bold">{m === "low" ? "Low-top (leather)" : "High-top (canvas)"}</p>
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted">Sending your own pair? Pick the closest shape — the artist adapts the design to your exact model.</p>
              </div>
              <div>
                <p className="eyebrow">Which shoe?</p>
                <div className="mt-2 grid gap-2">
                  {(Object.keys(SOURCES) as ShoeSource[]).map((s) => (
                    <button key={s} className={`card p-4 text-left ${source === s ? "ring-2 ring-signal" : ""}`} onClick={() => setSource(s)}>
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-bold">{SOURCES[s].name}</p>
                        <p className="font-mono text-sm">{inr(priceFor(tier, s))}</p>
                      </div>
                      <p className="mt-1 text-xs text-muted">{SOURCES[s].note}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* mobile quote bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-white/10 bg-ink/95 px-4 py-3 backdrop-blur lg:hidden">
        <div>
          <p className="text-lg font-black leading-none">{inr(price)}</p>
          <p className="text-xs text-muted">estimated · {TIERS[source !== "byos" && tier === "accent" ? "core" : tier].name}</p>
        </div>
        <button className="btn btn-primary !py-2.5" onClick={() => setSubmitOpen(true)}>Get quote →</button>
      </div>

      {submitOpen ? (
        <SubmitDialog
          design={{ ...design, prompt }}
          name={name}
          tier={tier}
          source={source}
          setSource={setSource}
          getPng={async () => {
            const el = svgEl();
            return el ? svgToPngDataUrl(el, 1200) : null;
          }}
          onClose={() => setSubmitOpen(false)}
        />
      ) : null}

      {toast ? (
        <div className="fixed bottom-24 lg:bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-bone px-4 py-2 text-sm font-medium text-ink shadow-xl">{toast}</div>
      ) : null}
    </div>
  );
}

function Swatches({ value, onPick }: { value: string; onPick: (hex: string) => void }) {
  return (
    <div>
      <p className="eyebrow">Paint colour</p>
      <div className="mt-2 grid grid-cols-10 gap-2">
        {PAINT_SWATCHES.map((s) => (
          <button
            key={s.hex}
            title={s.name}
            aria-label={s.name}
            onClick={() => onPick(s.hex)}
            className={`aspect-square rounded-full border-2 transition ${value.toLowerCase() === s.hex ? "border-signal scale-110" : "border-white/15"}`}
            style={{ background: s.hex }}
          />
        ))}
      </div>
      <label className="mt-3 flex items-center gap-2 text-sm text-muted">
        <input type="color" value={value} onChange={(e) => onPick(e.target.value)} className="h-8 w-10 cursor-pointer rounded bg-transparent" />
        Custom colour · nearest paint: <span className="text-bone">{nearestSwatch(value)}</span>
      </label>
    </div>
  );
}

function PatternsPanel({ layers, onChange }: { layers: PatternLayer[]; onChange: (l: PatternLayer[]) => void }) {
  const update = (i: number, patch: Partial<PatternLayer>) => onChange(layers.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  return (
    <div className="space-y-4">
      {layers.map((l, i) => (
        <div key={i} className="card space-y-4 p-4">
          <div className="flex items-center justify-between">
            <p className="font-bold">Layer {i + 1}</p>
            <button className="text-sm text-muted hover:text-signal" onClick={() => onChange(layers.filter((_, j) => j !== i))}>Remove</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {PATTERNS.filter((p) => p.id !== "none").map((p) => (
              <button key={p.id} className="chip" data-on={l.type === p.id} onClick={() => update(i, { type: p.id as PatternType })}>
                {p.label}
              </button>
            ))}
          </div>
          <div>
            <p className="eyebrow">On</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {ZONES.map((z) => (
                <button key={z.id} className="chip" data-on={l.zone === z.id} onClick={() => update(i, { zone: z.id })}>
                  {z.label}
                </button>
              ))}
            </div>
          </div>
          <Swatches value={l.color} onPick={(c) => update(i, { color: c })} />
          <div className="grid grid-cols-2 gap-4 text-sm">
            <label>
              <span className="eyebrow">Size</span>
              <input type="range" min={0.6} max={1.8} step={0.1} value={l.scale} onChange={(e) => update(i, { scale: Number(e.target.value) })} className="mt-2 w-full accent-[#ff5a1f]" />
            </label>
            <label>
              <span className="eyebrow">Strength</span>
              <input type="range" min={0.2} max={1} step={0.05} value={l.opacity} onChange={(e) => update(i, { opacity: Number(e.target.value) })} className="mt-2 w-full accent-[#ff5a1f]" />
            </label>
          </div>
        </div>
      ))}
      {layers.length < 2 ? (
        <button
          className="btn btn-ghost w-full"
          onClick={() => onChange([...layers, { type: "stripes", zone: layers.length ? "toe" : "quarter", color: "#141414", scale: 1, opacity: 1 }])}
        >
          ＋ Add pattern layer
        </button>
      ) : (
        <p className="text-xs text-muted">Two layers max — more detail is better added by the artist in your quote notes.</p>
      )}
    </div>
  );
}
