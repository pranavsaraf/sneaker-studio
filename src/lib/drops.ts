import { DEFAULT_DESIGN, type Design } from "./design";
import type { TierId } from "./config";

export interface DropDesign {
  slug: string;
  name: string;
  story: string;
  forWho: string;
  tier: TierId;
  bg: string;
  design: Design;
}

function d(slug: string, name: string, story: string, forWho: string, tier: TierId, bg: string, patch: (x: Design) => void): DropDesign {
  const x: Design = structuredClone(DEFAULT_DESIGN);
  patch(x);
  return { slug, name, story, forWho, tier, bg, design: x };
}

// Drop 001 — original designs, no characters, crests or brand logos.
export const DROP_001: DropDesign[] = [
  d("horn-ok", "Horn OK Please", "Highway truck-art energy: sun-yellow chevrons, red heel, green laces.", "Desi streetwear", "full", "#ffe27a", (x) => {
    Object.assign(x.colors, { upper: "#f4f1ea", quarter: "#ffcc29", heel: "#d7263d", toe: "#f4f1ea", eyestay: "#1f5c3a", accent: "#2457ff", collar: "#d7263d", tongue: "#ffcc29", laces: "#1f5c3a", outsole: "#d7263d" });
    x.patterns = [{ type: "chevron", zone: "quarter", color: "#d7263d", scale: 0.7, opacity: 1 }, { type: "petals", zone: "toe", color: "#2457ff", scale: 0.6, opacity: 0.9 }];
    x.text = { value: "HORN OK", zone: "heel", color: "#ffcc29", font: "block" };
    x.seed = 101;
  }),
  d("mandala-mood", "Mandala Mood", "Clean white base, one navy mandala panel. Quiet flex.", "Minimal & festive", "core", "#8fd3ff", (x) => {
    Object.assign(x.colors, { heel: "#1c2a59", eyestay: "#1c2a59", accent: "#c8a24a", collar: "#1c2a59", laces: "#f4f1ea" });
    x.patterns = [{ type: "mandala", zone: "quarter", color: "#1c2a59", scale: 0.8, opacity: 1 }];
    x.seed = 102;
  }),
  d("bride", "Shaadi Squad: Bride", "Maroon, gold paisley and BRIDE on the heel. Dance through the sangeet.", "Weddings", "full", "#ff8fd0", (x) => {
    Object.assign(x.colors, { upper: "#f4f1ea", quarter: "#6d1a2b", heel: "#c8a24a", toe: "#f4f1ea", eyestay: "#c8a24a", accent: "#6d1a2b", collar: "#c8a24a", tongue: "#6d1a2b", laces: "#c8a24a" });
    x.patterns = [{ type: "paisley", zone: "quarter", color: "#c8a24a", scale: 0.75, opacity: 1 }, { type: "mandala", zone: "toe", color: "#6d1a2b", scale: 0.5, opacity: 0.8 }];
    x.text = { value: "BRIDE", zone: "heel", color: "#6d1a2b", font: "script" };
    x.seed = 103;
  }),
  d("groom", "Shaadi Squad: Groom", "Ivory and gold with a mandala toe. Matches the sherwani, survives the baraat.", "Weddings", "core", "#ffe27a", (x) => {
    Object.assign(x.colors, { upper: "#f4f1ea", quarter: "#f4f1ea", heel: "#c8a24a", toe: "#f4f1ea", eyestay: "#c8a24a", accent: "#c8a24a", collar: "#6d1a2b", laces: "#c8a24a" });
    x.patterns = [{ type: "mandala", zone: "toe", color: "#c8a24a", scale: 0.55, opacity: 1 }];
    x.text = { value: "GROOM", zone: "heel", color: "#f4f1ea", font: "script" };
    x.seed = 104;
  }),
  d("main-character", "Main Character", "Lilac base, hot-pink hearts, MC on the heel. Self-explanatory.", "Gifting & Gen-Z", "core", "#c7b8ff", (x) => {
    Object.assign(x.colors, { upper: "#b9a7ff", quarter: "#b9a7ff", heel: "#ff4fa3", toe: "#b9a7ff", eyestay: "#f4f1ea", accent: "#ff4fa3", collar: "#f4f1ea", tongue: "#ff4fa3", laces: "#f4f1ea", midsole: "#f4f1ea", outsole: "#ff4fa3" });
    x.patterns = [{ type: "hearts", zone: "upper", color: "#ff4fa3", scale: 0.8, opacity: 0.85 }];
    x.text = { value: "MC", zone: "heel", color: "#f4f1ea", font: "block" };
    x.seed = 105;
  }),
  d("static-shock", "Static Shock", "Jet black with volt lightning and a volt sole. Loud on purpose.", "Streetwear", "full", "#d7ff3a", (x) => {
    Object.assign(x.colors, { upper: "#141414", quarter: "#141414", heel: "#d7ff3a", toe: "#141414", eyestay: "#d7ff3a", accent: "#5b2bd9", collar: "#d7ff3a", tongue: "#141414", laces: "#d7ff3a", midsole: "#f4f1ea", outsole: "#d7ff3a" });
    x.patterns = [{ type: "lightning", zone: "upper", color: "#d7ff3a", scale: 0.9, opacity: 0.9 }];
    x.seed = 106;
  }),
  d("chai-chill", "Chai & Chill", "Tan, chocolate and cream, like the first sip at 4 pm.", "Everyday", "accent", "#ffb36b", (x) => {
    Object.assign(x.colors, { heel: "#c79a6b", accent: "#4a2c1d", collar: "#c79a6b", laces: "#c79a6b", outsole: "#4a2c1d" });
    x.text = { value: "chai?", zone: "side", color: "#4a2c1d", font: "script" };
    x.seed = 107;
  }),
  d("monsoon", "Monsoon Mood", "Sky blue waves with teal laces. Puddle-proof finish (still, don't jump in them).", "Everyday", "core", "#9ef0c8", (x) => {
    Object.assign(x.colors, { upper: "#f4f1ea", quarter: "#7cc6ff", heel: "#108a8a", toe: "#f4f1ea", eyestay: "#108a8a", accent: "#1c2a59", collar: "#7cc6ff", laces: "#108a8a" });
    x.patterns = [{ type: "waves", zone: "quarter", color: "#1c2a59", scale: 0.8, opacity: 0.8 }, { type: "dots", zone: "toe", color: "#7cc6ff", scale: 0.6, opacity: 0.8 }];
    x.seed = 108;
  }),
  d("gully-xi", "Gully XI", "Navy stripes, red heel, your number on the back. Original sports-style, no team crests.", "Sports fans", "core", "#8fd3ff", (x) => {
    Object.assign(x.colors, { heel: "#d7263d", eyestay: "#1c2a59", accent: "#1c2a59", collar: "#d7263d", laces: "#1c2a59", outsole: "#1c2a59" });
    x.patterns = [{ type: "stripes", zone: "quarter", color: "#1c2a59", scale: 0.6, opacity: 0.9 }];
    x.text = { value: "11", zone: "heel", color: "#f4f1ea", font: "block" };
    x.seed = 109;
  }),
  d("desi-pop", "Desi Pop", "Saffron, magenta and teal geometry. Bazaar colours, gallery lines.", "Desi streetwear", "full", "#ff8fd0", (x) => {
    Object.assign(x.colors, { upper: "#ff5a1f", quarter: "#ff5a1f", heel: "#108a8a", toe: "#ff4fa3", eyestay: "#108a8a", accent: "#ffcc29", collar: "#ff4fa3", tongue: "#108a8a", laces: "#ffcc29", outsole: "#108a8a" });
    x.patterns = [{ type: "triangles", zone: "quarter", color: "#ffcc29", scale: 0.7, opacity: 0.9 }, { type: "dots", zone: "toe", color: "#f4f1ea", scale: 0.5, opacity: 0.9 }];
    x.seed = 110;
  }),
  d("starchild", "Y2K Starchild", "High-top in pink and chrome-silver stars. Low-rise jeans not included.", "Gen-Z", "full", "#c7b8ff", (x) => {
    x.model = "high";
    Object.assign(x.colors, { upper: "#ff4fa3", quarter: "#ff4fa3", heel: "#b9a7ff", toe: "#f4f1ea", eyestay: "#f4f1ea", accent: "#b9a7ff", collar: "#f4f1ea", tongue: "#ff4fa3", laces: "#f4f1ea" });
    x.patterns = [{ type: "stars", zone: "upper", color: "#f4f1ea", scale: 0.9, opacity: 0.9 }];
    x.seed = 111;
  }),
  d("couple-goals", "Couple Goals", "Red hearts and your initials. Order two sizes, one design.", "Couples & anniversaries", "core", "#ffe27a", (x) => {
    Object.assign(x.colors, { heel: "#d7263d", eyestay: "#f4f1ea", accent: "#d7263d", collar: "#d7263d", laces: "#d7263d" });
    x.patterns = [{ type: "hearts", zone: "quarter", color: "#d7263d", scale: 0.7, opacity: 0.9 }];
    x.text = { value: "A + R", zone: "side", color: "#d7263d", font: "script" };
    x.seed = 112;
  }),
];
