import type { TierId } from "./config";

export type ModelId = "low" | "high";
export type Zone =
  | "upper"
  | "quarter"
  | "heel"
  | "toe"
  | "eyestay"
  | "accent"
  | "collar"
  | "tongue";
export type ColorPart = Zone | "laces" | "midsole" | "outsole";

export type PatternType =
  | "none"
  | "stripes"
  | "dots"
  | "checker"
  | "waves"
  | "stars"
  | "triangles"
  | "petals"
  | "paisley"
  | "drip"
  | "splatter"
  | "flames"
  | "speed"
  | "hearts"
  | "lightning"
  | "chevron"
  | "mandala";

export type TextFont = "block" | "script" | "mono";
export type TextZone = "side" | "heel" | "toe";

export interface PatternLayer {
  type: PatternType;
  zone: Zone;
  color: string;
  scale: number; // 0.6 - 1.8
  opacity: number; // 0.2 - 1
}

export interface Design {
  v: 1;
  model: ModelId;
  colors: Record<ColorPart, string>;
  patterns: PatternLayer[]; // max 2
  text: { value: string; zone: TextZone; color: string; font: TextFont };
  prompt: string;
  seed: number;
}

export const ZONES: { id: Zone; label: string }[] = [
  { id: "upper", label: "Whole upper" },
  { id: "quarter", label: "Back panel" },
  { id: "heel", label: "Heel" },
  { id: "toe", label: "Toe cap" },
  { id: "eyestay", label: "Lace panel" },
  { id: "accent", label: "Side stripe" },
  { id: "collar", label: "Collar" },
  { id: "tongue", label: "Tongue" },
];

export const COLOR_PARTS: { id: ColorPart; label: string }[] = [
  ...ZONES,
  { id: "laces", label: "Laces" },
  { id: "midsole", label: "Midsole" },
  { id: "outsole", label: "Outsole" },
];

export const PATTERNS: { id: PatternType; label: string }[] = [
  { id: "none", label: "None" },
  { id: "stripes", label: "Stripes" },
  { id: "dots", label: "Dots" },
  { id: "checker", label: "Checker" },
  { id: "waves", label: "Waves" },
  { id: "stars", label: "Stars" },
  { id: "triangles", label: "Geometric" },
  { id: "petals", label: "Floral" },
  { id: "paisley", label: "Paisley" },
  { id: "drip", label: "Drip" },
  { id: "splatter", label: "Splatter" },
  { id: "flames", label: "Flames" },
  { id: "speed", label: "Speed lines" },
  { id: "hearts", label: "Hearts" },
  { id: "lightning", label: "Lightning" },
  { id: "chevron", label: "Truck-art chevron" },
  { id: "mandala", label: "Mandala" },
];

// A palette of paint colours an artist can actually mix and match.
export const PAINT_SWATCHES: { name: string; hex: string }[] = [
  { name: "Bone white", hex: "#f4f1ea" },
  { name: "Jet black", hex: "#141414" },
  { name: "Concrete", hex: "#8e8e8e" },
  { name: "Signal orange", hex: "#ff5a1f" },
  { name: "Fire red", hex: "#d7263d" },
  { name: "Maroon", hex: "#6d1a2b" },
  { name: "Hot pink", hex: "#ff4fa3" },
  { name: "Lavender", hex: "#b9a7ff" },
  { name: "Royal purple", hex: "#5b2bd9" },
  { name: "Navy", hex: "#1c2a59" },
  { name: "Cobalt", hex: "#2457ff" },
  { name: "Sky", hex: "#7cc6ff" },
  { name: "Teal", hex: "#108a8a" },
  { name: "Mint", hex: "#9ef0c8" },
  { name: "Forest", hex: "#1f5c3a" },
  { name: "Volt", hex: "#d7ff3a" },
  { name: "Sun yellow", hex: "#ffcc29" },
  { name: "Gold", hex: "#c8a24a" },
  { name: "Tan", hex: "#c79a6b" },
  { name: "Chocolate", hex: "#4a2c1d" },
];

export const DEFAULT_DESIGN: Design = {
  v: 1,
  model: "low",
  colors: {
    upper: "#f4f1ea",
    quarter: "#f4f1ea",
    heel: "#f4f1ea",
    toe: "#f4f1ea",
    eyestay: "#f4f1ea",
    accent: "#f4f1ea",
    collar: "#e9e4da",
    tongue: "#f4f1ea",
    laces: "#f4f1ea",
    midsole: "#f7f5f0",
    outsole: "#e8e3d8",
  },
  patterns: [],
  text: { value: "", zone: "side", color: "#141414", font: "block" },
  prompt: "",
  seed: 1,
};

// ---------- Encoding for share links ----------

export function encodeDesign(d: Design): string {
  const json = JSON.stringify(d);
  const b64 =
    typeof window === "undefined"
      ? Buffer.from(json, "utf8").toString("base64")
      : btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeDesign(s: string | null | undefined): Design | null {
  if (!s) return null;
  try {
    let b64 = s.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const json =
      typeof window === "undefined"
        ? Buffer.from(b64, "base64").toString("utf8")
        : decodeURIComponent(escape(atob(b64)));
    const d = JSON.parse(json);
    return sanitizeDesign(d);
  } catch {
    return null;
  }
}

const HEX = /^#[0-9a-f]{6}$/i;

export function sanitizeDesign(raw: unknown): Design | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Partial<Design>;
  const d: Design = structuredClone(DEFAULT_DESIGN);
  if (r.model === "low" || r.model === "high") d.model = r.model;
  if (r.colors && typeof r.colors === "object") {
    for (const p of COLOR_PARTS) {
      const c = (r.colors as Record<string, unknown>)[p.id];
      if (typeof c === "string" && HEX.test(c)) d.colors[p.id] = c;
    }
  }
  if (Array.isArray(r.patterns)) {
    d.patterns = r.patterns.slice(0, 2).flatMap((p) => {
      if (!p || !PATTERNS.some((x) => x.id === p.type) || p.type === "none") return [];
      if (!ZONES.some((z) => z.id === p.zone)) return [];
      return [
        {
          type: p.type,
          zone: p.zone,
          color: typeof p.color === "string" && HEX.test(p.color) ? p.color : "#141414",
          scale: clamp(Number(p.scale) || 1, 0.6, 1.8),
          opacity: clamp(Number(p.opacity) || 1, 0.2, 1),
        },
      ];
    });
  }
  if (r.text && typeof r.text === "object") {
    d.text.value = String(r.text.value || "").slice(0, 18);
    if (["side", "heel", "toe"].includes(r.text.zone as string)) d.text.zone = r.text.zone as TextZone;
    if (typeof r.text.color === "string" && HEX.test(r.text.color)) d.text.color = r.text.color;
    if (["block", "script", "mono"].includes(r.text.font as string)) d.text.font = r.text.font as TextFont;
  }
  d.prompt = String(r.prompt || "").slice(0, 240);
  d.seed = Number.isFinite(r.seed) ? Number(r.seed) : 1;
  return d;
}

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

// ---------- Complexity, tier and paint list ----------

export function paintColors(d: Design): string[] {
  const neutral = new Set(["#f4f1ea", "#e9e4da", "#f7f5f0", "#e8e3d8"]);
  const set = new Set<string>();
  const painted: ColorPart[] = ["upper", "quarter", "heel", "toe", "eyestay", "accent", "collar", "tongue", "midsole", "outsole"];
  for (const p of painted) {
    const c = d.colors[p].toLowerCase();
    if (!neutral.has(c)) set.add(c);
  }
  for (const p of d.patterns) set.add(p.color.toLowerCase());
  if (d.text.value.trim()) set.add(d.text.color.toLowerCase());
  return [...set];
}

export function estimateTier(d: Design): { tier: TierId; reasons: string[] } {
  const colors = paintColors(d).length;
  const heavy = d.patterns.filter((p) =>
    ["paisley", "petals", "flames", "splatter", "drip", "stars", "speed", "mandala", "lightning"].includes(p.type),
  ).length;
  const big = d.patterns.some((p) => p.zone === "upper");
  const reasons: string[] = [];
  reasons.push(`${colors} paint colour${colors === 1 ? "" : "s"}`);
  if (d.patterns.length) reasons.push(`${d.patterns.length} pattern layer${d.patterns.length > 1 ? "s" : ""}`);
  if (d.text.value.trim()) reasons.push("custom text");
  let tier: TierId = "accent";
  if (colors > 3 || d.patterns.length > 0) tier = "core";
  if (colors > 5 || d.patterns.length > 1 || (heavy && big)) tier = "full";
  return { tier, reasons };
}

export function nearestSwatch(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  let best = PAINT_SWATCHES[0];
  let bd = Infinity;
  for (const s of PAINT_SWATCHES) {
    const [r2, g2, b2] = hexToRgb(s.hex);
    const dd = (r - r2) ** 2 + (g - g2) ** 2 + (b - b2) ** 2;
    if (dd < bd) {
      bd = dd;
      best = s;
    }
  }
  return best.name;
}

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

// ---------- Original-art filter ----------

const BLOCKED: [RegExp, string][] = [
  [/\b(naruto|sasuke|itachi|kakashi|goku|vegeta|saiyan|luffy|zoro|one ?piece|demon ?slayer|tanjiro|nezuko|rengoku|gojo|jujutsu|jjk|toji|megumi|pikachu|pokemon|totoro|ghibli|dragon ?ball|attack on titan|death ?note|bleach|black clover)\b/gi, "anime-style"],
  [/\b(marvel|spider-?man|iron ?man|venom|batman|joker|superman|harley quinn|avengers|thanos|deadpool|wolverine|dc comics)\b/gi, "comic-style"],
  [/\b(mickey|minnie|disney|pixar|frozen|elsa|simpsons|scooby|tom and jerry|looney|minions?|barbie|hello kitty|harry potter|hogwarts|star ?wars|stranger things|friends tv)\b/gi, "cartoon-style"],
  [/\b(ferrari|mclaren|red ?bull|mercedes|amg|bmw|porsche|lamborghini|f1|formula ?1)\b/gi, "racing-style"],
  [/\b(real madrid|barcelona|barca|arsenal|manchester|man ?utd|liverpool|chelsea|psg|juventus|csk|rcb|mumbai indians|kkr|ipl|nba|lakers|bulls|fifa|messi|ronaldo|kohli|dhoni|kobe|lebron|jordan)\b/gi, "sports-style"],
  [/\b(nike|swoosh|adidas|puma|gucci|louis ?vuitton|\blv\b|dior|chanel|supreme|off-?white|bape|coca-?cola|pepsi|budweiser|jagermeister|apple logo|bts|coldplay)\b/gi, "original-logo-free"],
];

export function filterPrompt(prompt: string): { clean: string; removed: string[] } {
  let clean = prompt;
  const removed: string[] = [];
  for (const [re, replacement] of BLOCKED) {
    clean = clean.replace(re, (m) => {
      removed.push(m);
      return replacement;
    });
  }
  return { clean: clean.replace(/\s+/g, " ").trim(), removed: [...new Set(removed)] };
}

// ---------- Seeded randomness ----------

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Concept generator ----------

const COLOR_WORDS: [RegExp, string][] = [
  [/\bblack|dark|noir|midnight\b/i, "#141414"],
  [/\bwhite|clean|cream|ivory\b/i, "#f4f1ea"],
  [/\bgr[ae]y|silver|concrete|smoke\b/i, "#8e8e8e"],
  [/\borange|tangerine|saffron\b/i, "#ff5a1f"],
  [/\bred|crimson|scarlet\b/i, "#d7263d"],
  [/\bmaroon|burgundy|wine\b/i, "#6d1a2b"],
  [/\bpink|rose|blush\b/i, "#ff4fa3"],
  [/\blavender|lilac|pastel\b/i, "#b9a7ff"],
  [/\bpurple|violet\b/i, "#5b2bd9"],
  [/\bnavy\b/i, "#1c2a59"],
  [/\bblue|cobalt|royal\b/i, "#2457ff"],
  [/\b(sky ?blue|baby blue|ice blue|powder blue|light blue)\b/i, "#7cc6ff"],
  [/\bteal|turquoise|aqua\b/i, "#108a8a"],
  [/\bmint\b/i, "#9ef0c8"],
  [/\bgreen|forest|olive\b/i, "#1f5c3a"],
  [/\bvolt|neon|lime\b/i, "#d7ff3a"],
  [/\b(yellow|mustard|sunflower)\b/i, "#ffcc29"],
  [/\bgold|golden\b/i, "#c8a24a"],
  [/\btan|beige|sand|khaki\b/i, "#c79a6b"],
  [/\bbrown|chocolate|coffee|mocha\b/i, "#4a2c1d"],
];

interface Theme {
  re: RegExp;
  palette: string[];
  patterns: PatternType[];
}

const THEMES: Theme[] = [
  { re: /ocean|sea|wave|beach|surf|water/i, palette: ["#1c2a59", "#7cc6ff", "#f4f1ea", "#108a8a"], patterns: ["waves", "dots"] },
  { re: /galaxy|space|star|cosmic|night|moon/i, palette: ["#141414", "#5b2bd9", "#b9a7ff", "#f4f1ea"], patterns: ["stars", "splatter"] },
  { re: /flor|flower|bloom|garden|spring|petal/i, palette: ["#f4f1ea", "#ff4fa3", "#1f5c3a", "#ffcc29"], patterns: ["petals", "dots"] },
  { re: /graffiti|street|urban|drip|paint|splash/i, palette: ["#141414", "#d7ff3a", "#ff4fa3", "#f4f1ea"], patterns: ["drip", "splatter"] },
  { re: /desi|indian|mandala|paisley|ethnic|wedding|shaadi|mehndi|haldi|rangoli|festive|diwali/i, palette: ["#6d1a2b", "#c8a24a", "#f4f1ea", "#ff5a1f"], patterns: ["paisley", "mandala"] },
  { re: /truck|horn ok|highway|dhaba/i, palette: ["#ffcc29", "#d7263d", "#1f5c3a", "#2457ff"], patterns: ["chevron", "petals"] },
  { re: /electric|thunder|lightning|storm|static/i, palette: ["#141414", "#d7ff3a", "#5b2bd9", "#f4f1ea"], patterns: ["lightning", "speed"] },
  { re: /fire|flame|hot|blaze|lava/i, palette: ["#141414", "#ff5a1f", "#ffcc29", "#d7263d"], patterns: ["flames", "speed"] },
  { re: /skate|checker|check|retro|90s|vintage/i, palette: ["#141414", "#f4f1ea", "#d7263d", "#ffcc29"], patterns: ["checker", "stripes"] },
  { re: /geometric|abstract|bauhaus|shape|modern|art/i, palette: ["#2457ff", "#ff5a1f", "#ffcc29", "#f4f1ea"], patterns: ["triangles", "dots"] },
  { re: /anime|manga|comic|cartoon|pop/i, palette: ["#f4f1ea", "#141414", "#d7263d", "#2457ff"], patterns: ["speed", "dots"] },
  { re: /racing|race|speed|motorsport|track/i, palette: ["#d7263d", "#141414", "#f4f1ea", "#ffcc29"], patterns: ["checker", "speed"] },
  { re: /sport|cricket|football|team|jersey/i, palette: ["#1c2a59", "#ffcc29", "#f4f1ea", "#d7263d"], patterns: ["stripes", "speed"] },
  { re: /love|couple|valentine|heart|anniversary/i, palette: ["#f4f1ea", "#d7263d", "#ff4fa3", "#6d1a2b"], patterns: ["hearts", "dots"] },
  { re: /minimal|clean|simple|subtle|classy/i, palette: ["#f4f1ea", "#141414", "#8e8e8e", "#c79a6b"], patterns: ["none"] },
  { re: /nature|forest|earth|camo|jungle|leaf/i, palette: ["#1f5c3a", "#c79a6b", "#4a2c1d", "#f4f1ea"], patterns: ["petals", "splatter"] },
  { re: /sunset|summer|tropical|citrus/i, palette: ["#ff5a1f", "#ffcc29", "#ff4fa3", "#5b2bd9"], patterns: ["waves", "stripes"] },
];

export function promptPalette(prompt: string): string[] {
  const out: string[] = [];
  for (const [re, hex] of COLOR_WORDS) if (re.test(prompt) && !out.includes(hex)) out.push(hex);
  return out;
}

function matchTheme(prompt: string): Theme | null {
  return THEMES.find((t) => t.re.test(prompt)) || null;
}

export interface Concept {
  design: Design;
  title: string;
  note: string;
}

const CONCEPT_NAMES = ["Statement", "Balanced", "Bold contrast", "Subtle"];

/**
 * Builds four design concepts from a sentence, a style chip and an optional reference palette.
 * Runs fully in the browser at zero cost. Each concept stays within paintable colours.
 */
export function generateConcepts(opts: {
  prompt: string;
  style: string;
  referencePalette: string[];
  model: ModelId;
  text?: string;
  nonce: number;
}): Concept[] {
  const full = `${opts.prompt} ${opts.style}`.trim();
  const theme = matchTheme(full);
  // Colours the customer named (or that came from their reference) always lead.
  const named = dedupe([...opts.referencePalette, ...promptPalette(full)]);
  const pool = dedupe([...named, ...(theme?.palette || []), ...fallbackPalette(full + opts.nonce)]);
  const patternPool: PatternType[] = theme?.patterns?.length
    ? theme.patterns
    : (["stripes", "dots", "triangles", "waves"] as PatternType[]);
  const seed0 = hashString(full + "|" + opts.nonce);
  const light = named.find((c) => luminance(c) > 0.75) || pool.find((c) => luminance(c) > 0.75) || "#f4f1ea";
  const dark = named.find((c) => luminance(c) < 0.12) || pool.find((c) => luminance(c) < 0.12) || "#141414";
  const colorful = pool.filter((c) => c !== light && c !== dark);
  // Variety comes from the nonce: later rounds rotate which supporting colour appears.
  const support = colorful.slice(named.filter((c) => colorful.includes(c)).length);
  const rot = support.length ? opts.nonce % support.length : 0;
  const ordered = [...colorful.filter((c) => named.includes(c)), ...support.slice(rot), ...support.slice(0, rot)];
  const at = (k: number) => ordered[k] || ordered[0] || dark;
  const picks: [string, string][] = [
    [at(0), at(1)],
    [at(1), at(0)],
    [at(0), at(2)],
    [at(0), at(1)],
  ];

  return CONCEPT_NAMES.map((name, i) => {
    const r = rng(seed0 + i * 7919);
    const [pop, pop2Raw] = picks[i];
    const pop2 = pop2Raw === pop ? dark : pop2Raw;

    const d: Design = structuredClone(DEFAULT_DESIGN);
    d.model = opts.model;
    d.prompt = opts.prompt;
    d.seed = Math.floor(r() * 1e9);

    if (i === 0) {
      // Statement: coloured upper, contrast panels, pattern on whole upper
      d.colors.upper = pop;
      d.colors.quarter = pop;
      d.colors.toe = pop;
      d.colors.eyestay = dark;
      d.colors.heel = dark;
      d.colors.accent = light;
      d.colors.collar = dark;
      d.colors.tongue = pop;
      d.colors.laces = light;
      d.colors.midsole = light;
      d.colors.outsole = dark;
      addPattern(d, patternPool[0], "upper", contrastOf(pop, light, dark), 0.85, 1);
    } else if (i === 1) {
      // Balanced: light base, colour blocking, pattern on back panel
      d.colors.upper = light;
      d.colors.quarter = pop;
      d.colors.heel = pop2;
      d.colors.toe = light;
      d.colors.eyestay = pop2;
      d.colors.accent = dark;
      d.colors.collar = pop2;
      d.colors.tongue = light;
      d.colors.laces = light;
      addPattern(d, patternPool[(1 % patternPool.length)] || patternPool[0], "quarter", contrastOf(pop, light, dark), 1, 1);
    } else if (i === 2) {
      // Bold contrast: dark base, pop accents
      d.colors.upper = dark;
      d.colors.quarter = dark;
      d.colors.heel = pop;
      d.colors.toe = dark;
      d.colors.eyestay = pop;
      d.colors.accent = pop;
      d.colors.collar = pop2;
      d.colors.tongue = dark;
      d.colors.laces = pop;
      d.colors.midsole = light;
      d.colors.outsole = pop2;
      addPattern(d, patternPool[0], "accent", contrastOf(pop, light, dark), 1.2, 1);
      if (patternPool[1]) addPattern(d, patternPool[1], "toe", pop, 0.8, 0.7);
    } else {
      // Subtle: almost white, small details
      d.colors.accent = pop;
      d.colors.heel = pop;
      d.colors.eyestay = light;
      d.colors.collar = pop2;
      addPattern(d, patternPool[patternPool.length - 1], "toe", pop, 0.8, 0.6);
    }
    if (opts.text) d.text = { value: opts.text.slice(0, 18), zone: "heel", color: contrastOf(d.colors.heel, light, dark), font: "block" };
    return {
      design: d,
      title: name,
      note: describe(d),
    };
  });
}

function addPattern(d: Design, type: PatternType, zone: Zone, color: string, scale: number, opacity: number) {
  if (!type || type === "none") return;
  d.patterns.push({ type, zone, color, scale, opacity });
}

function contrastOf(bg: string, light: string, dark: string) {
  return luminance(bg) > 0.55 ? dark : light;
}

function describe(d: Design): string {
  const cols = paintColors(d).map(nearestSwatch);
  const pats = d.patterns.map((p) => `${PATTERNS.find((x) => x.id === p.type)?.label.toLowerCase()} on ${ZONES.find((z) => z.id === p.zone)?.label.toLowerCase()}`);
  return `${dedupe(cols).slice(0, 5).join(", ")}${pats.length ? " · " + pats.join(", ") : ""}`;
}

function fallbackPalette(prompt: string): string[] {
  const r = rng(hashString(prompt || "default"));
  return shuffle(PAINT_SWATCHES.map((s) => s.hex), r).slice(0, 4);
}

function shuffle<T>(arr: T[], r: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function dedupe(a: string[]): string[] {
  return [...new Set(a.map((x) => x.toLowerCase()))];
}

// ---------- Reference image palette (browser only) ----------

export async function extractPalette(file: File, k = 5): Promise<string[]> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const size = 64;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    if (!ctx) return [];
    ctx.drawImage(img, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;
    const pts: [number, number, number][] = [];
    for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 128) pts.push([data[i], data[i + 1], data[i + 2]]);
    if (!pts.length) return [];
    // k-means
    const r = rng(42);
    let cents = Array.from({ length: k }, () => pts[Math.floor(r() * pts.length)]);
    for (let it = 0; it < 8; it++) {
      const sums = cents.map(() => [0, 0, 0, 0]);
      for (const p of pts) {
        let bi = 0;
        let bd = Infinity;
        cents.forEach((c2, ci) => {
          const dd = (p[0] - c2[0]) ** 2 + (p[1] - c2[1]) ** 2 + (p[2] - c2[2]) ** 2;
          if (dd < bd) {
            bd = dd;
            bi = ci;
          }
        });
        sums[bi][0] += p[0];
        sums[bi][1] += p[1];
        sums[bi][2] += p[2];
        sums[bi][3]++;
      }
      cents = cents.map((c2, ci) => (sums[ci][3] ? [sums[ci][0] / sums[ci][3], sums[ci][1] / sums[ci][3], sums[ci][2] / sums[ci][3]] : c2)) as [number, number, number][];
    }
    // snap to nearest paint swatch so the preview only promises paintable colours
    const snapped = cents.map((c2) => {
      const hex = rgbToHex(c2[0], c2[1], c2[2]);
      return PAINT_SWATCHES.find((s) => s.name === nearestSwatch(hex))!.hex;
    });
    return dedupe(snapped);
  } finally {
    URL.revokeObjectURL(url);
  }
}
