import { DEFAULT_DESIGN, type Design } from "./design";

function make(name: string, bg: string, tags: string[], patch: (d: Design) => void): { name: string; bg: string; tags: string[]; design: Design } {
  const d: Design = structuredClone(DEFAULT_DESIGN);
  patch(d);
  return { name, bg, tags, design: d };
}

export const PRESETS = [
  make("Night Bloom", "#ffe27a", ["floral", "after dark"], (d) => {
    Object.assign(d.colors, { upper: "#141414", quarter: "#141414", toe: "#141414", heel: "#5b2bd9", eyestay: "#5b2bd9", accent: "#b9a7ff", collar: "#5b2bd9", tongue: "#141414", laces: "#b9a7ff", outsole: "#141414" });
    d.patterns = [{ type: "petals", zone: "upper", color: "#b9a7ff", scale: 0.9, opacity: 0.9 }];
    d.seed = 11;
  }),
  make("Shaadi Gold", "#ff8fd0", ["wedding", "desi"], (d) => {
    Object.assign(d.colors, { upper: "#f4f1ea", quarter: "#6d1a2b", heel: "#c8a24a", toe: "#f4f1ea", eyestay: "#c8a24a", accent: "#6d1a2b", collar: "#c8a24a", laces: "#c8a24a" });
    d.patterns = [{ type: "paisley", zone: "quarter", color: "#c8a24a", scale: 0.8, opacity: 1 }];
    d.text = { value: "R ♥ A", zone: "heel", color: "#6d1a2b", font: "script" };
    d.seed = 22;
  }),
  make("Volt Drip", "#c7b8ff", ["graffiti", "loud"], (d) => {
    Object.assign(d.colors, { upper: "#f4f1ea", quarter: "#f4f1ea", heel: "#141414", toe: "#f4f1ea", eyestay: "#141414", accent: "#141414", collar: "#d7ff3a", laces: "#141414", outsole: "#d7ff3a" });
    d.patterns = [{ type: "drip", zone: "upper", color: "#d7ff3a", scale: 0.8, opacity: 1 }];
    d.seed = 33;
  }),
  make("Deep Sea", "#9ef0c8", ["ocean", "high-top"], (d) => {
    d.model = "high";
    Object.assign(d.colors, { upper: "#1c2a59", quarter: "#1c2a59", heel: "#7cc6ff", toe: "#f4f1ea", eyestay: "#f4f1ea", accent: "#7cc6ff", collar: "#108a8a", tongue: "#1c2a59", laces: "#f4f1ea" });
    d.patterns = [{ type: "waves", zone: "upper", color: "#7cc6ff", scale: 1, opacity: 0.7 }];
    d.seed = 44;
  }),
  make("Pit Lane", "#8fd3ff", ["racing-style", "07"], (d) => {
    Object.assign(d.colors, { upper: "#d7263d", quarter: "#d7263d", heel: "#141414", toe: "#d7263d", eyestay: "#141414", accent: "#f4f1ea", collar: "#141414", tongue: "#d7263d", laces: "#f4f1ea", outsole: "#141414" });
    d.patterns = [{ type: "checker", zone: "accent", color: "#141414", scale: 0.6, opacity: 1 }, { type: "speed", zone: "quarter", color: "#f4f1ea", scale: 1, opacity: 0.8 }];
    d.text = { value: "07", zone: "heel", color: "#f4f1ea", font: "block" };
    d.seed = 55;
  }),
  make("Sunday Sketch", "#d7ff3a", ["geometric", "playful"], (d) => {
    d.model = "high";
    Object.assign(d.colors, { upper: "#f4f1ea", heel: "#ff5a1f", accent: "#2457ff", collar: "#ffcc29", eyestay: "#f4f1ea", laces: "#ff5a1f" });
    d.patterns = [{ type: "triangles", zone: "toe", color: "#2457ff", scale: 0.7, opacity: 0.9 }, { type: "dots", zone: "quarter", color: "#ff5a1f", scale: 0.8, opacity: 0.8 }];
    d.seed = 66;
  }),
];
