import { useId } from "react";
import type { Design, ModelId, PatternLayer, Zone, ColorPart } from "@/lib/design";
import { rng } from "@/lib/design";

// Side-profile sneaker templates (toe points right). Original drawings with no brand marks.
interface Geometry {
  outline: string;
  lining: string;
  quarter: string;
  heel: string;
  toe: string;
  eyestay: string;
  accent: string;
  collar: string;
  tongue: string;
  tongueLabel: [number, number, number];
  eyelets: [number, number][];
  bow: [number, number];
  stitches: string[];
  text: { side: [number, number, number]; heel: [number, number, number]; toe: [number, number, number] };
}

const MIDSOLE =
  "M46 300 L748 298 C766 298 778 306 778 317 C778 330 762 338 738 338 L74 338 C56 338 46 330 44 318 C43 308 44 302 46 300 Z";
const OUTSOLE =
  "M74 338 L738 338 C756 338 770 334 776 326 C778 340 766 350 742 352 L80 352 C62 352 50 348 47 336 C55 338 64 338 74 338 Z";
const TOE_BOX = "M616 310 C618 262 666 240 726 248 C764 254 792 280 804 310 Z";

const LOW: Geometry = {
  outline:
    "M60 304 C48 268 50 212 72 170 C76 162 84 158 92 158 C122 168 170 182 222 180 C254 178 280 164 300 144 L308 138 C396 178 492 210 590 226 C664 238 728 248 756 270 C772 284 772 300 760 306 L60 306 Z",
  lining: "M92 158 C150 148 236 140 304 134 L308 138 C282 160 256 176 222 180 C170 182 122 168 92 158 Z",
  quarter: "M0 0 L340 0 C330 140 326 230 372 312 L0 312 Z",
  heel: "M0 0 L150 0 C132 120 126 230 168 312 L0 312 Z",
  toe: TOE_BOX,
  eyestay: "M304 134 C396 174 492 206 596 222 L590 248 C490 232 392 200 300 162 Z",
  accent: "M132 292 C222 268 332 228 470 220 C530 217 572 226 602 240 C552 236 482 238 410 250 C300 268 214 290 152 301 Z",
  collar: "M92 158 C122 168 170 182 222 180 C254 178 280 164 300 144 L310 156 C288 178 258 194 222 196 C168 198 120 186 86 172 Z",
  tongue: "M298 146 C294 116 302 90 326 82 C348 76 370 86 378 104 L392 152 C364 152 334 150 308 138 Z",
  tongueLabel: [324, 94, -12],
  eyelets: [
    [334, 157],
    [372, 173],
    [410, 187],
    [448, 199],
    [486, 208],
    [524, 216],
    [562, 222],
  ],
  bow: [328, 136],
  stitches: [
    "M146 304 C122 226 124 120 140 40",
    "M366 306 C320 230 324 140 334 0",
    "M624 306 C626 270 668 250 724 256 C760 262 786 284 796 306",
    "M300 170 C392 208 490 238 586 254",
    "M86 168 C120 178 168 188 222 188 C256 186 282 172 302 152",
  ],
  text: { side: [262, 246, 150], heel: [112, 238, 96], toe: [700, 288, 64] },
};

const HIGH: Geometry = {
  outline:
    "M60 304 C46 250 46 150 66 64 C70 56 78 52 88 52 C128 60 176 66 222 62 C250 60 272 54 292 46 L300 44 C312 90 322 120 338 140 C410 182 496 212 590 226 C664 238 728 248 756 270 C772 284 772 300 760 306 L60 306 Z",
  lining: "M88 52 C140 40 230 34 300 34 L300 44 C272 54 250 60 222 62 C176 66 128 60 88 52 Z",
  quarter: "M0 0 L352 0 C336 150 330 230 376 312 L0 312 Z",
  heel: "M0 0 L150 0 C128 120 124 230 168 312 L0 312 Z",
  toe: TOE_BOX,
  eyestay: "M296 40 C312 86 322 118 342 136 C414 180 496 206 596 222 L590 248 C494 232 404 204 318 160 C300 132 286 96 274 54 Z",
  accent: "M128 280 C222 252 332 220 470 218 C530 217 572 226 602 240 C552 236 482 238 410 250 C300 266 212 284 148 292 Z",
  collar: "M88 52 C128 60 176 66 222 62 C250 60 272 54 292 46 L298 62 C274 72 250 78 222 80 C174 84 126 78 84 70 Z",
  tongue: "M290 48 C288 26 300 10 322 8 C344 6 360 18 364 36 L370 76 C344 68 318 58 300 46 Z",
  tongueLabel: [320, 24, -10],
  eyelets: [
    [298, 64],
    [306, 90],
    [320, 116],
    [346, 141],
    [392, 167],
    [438, 187],
    [484, 203],
    [530, 214],
    [568, 222],
  ],
  bow: [300, 46],
  stitches: [
    "M144 304 C118 226 116 130 132 40",
    "M370 306 C324 230 330 150 346 0",
    "M624 306 C626 270 668 250 724 256 C760 262 786 284 796 306",
    "M316 168 C404 212 492 240 586 254",
    "M84 66 C126 76 174 82 222 78 C250 76 272 70 294 60",
  ],
  text: { side: [256, 238, 150], heel: [104, 196, 140], toe: [700, 288, 64] },
};

export const GEOMETRY: Record<ModelId, Geometry> = { low: LOW, high: HIGH };

const FONT: Record<string, { family: string; weight: number; style: string; spacing: number }> = {
  block: { family: "Impact, 'Arial Black', 'Helvetica Neue', Arial, sans-serif", weight: 900, style: "normal", spacing: 2 },
  script: { family: "'Brush Script MT', 'Segoe Script', 'Comic Sans MS', cursive", weight: 700, style: "italic", spacing: 0 },
  mono: { family: "'Courier New', ui-monospace, monospace", weight: 700, style: "normal", spacing: 3 },
};

export interface SneakerProps {
  design: Design;
  className?: string;
  highlight?: Zone | ColorPart | null;
  onZoneClick?: (z: ColorPart) => void;
  title?: string;
  shadow?: boolean;
}

export default function Sneaker({ design, className, highlight, onZoneClick, title, shadow = true }: SneakerProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = GEOMETRY[design.model] || LOW;
  const c = design.colors;
  const clip = `u${uid}`;
  const ds = `ds${uid}`;
  const click = (z: ColorPart) => (onZoneClick ? () => onZoneClick(z) : undefined);
  const cursor = onZoneClick ? "pointer" : undefined;
  const zonePath = (z: Zone): string => (z === "upper" ? g.outline : (g as unknown as Record<string, string>)[z]);

  const edge = (hex: string) => (isDark(hex) ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.22)");
  const thread = (hex: string) => (isDark(hex) ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.32)");
  const liningCol = shade(c.collar, -0.55);

  return (
    <svg viewBox="0 0 800 400" className={className} role="img" aria-label={title || "Custom sneaker design"} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id={clip}>
          <path d={g.outline} />
        </clipPath>
        <clipPath id={`toe${uid}`}>
          <path d={g.toe} />
        </clipPath>
        {design.patterns.map((p, i) => (
          <clipPath id={`z${uid}${i}`} key={`c${i}`}>
            <path d={zonePath(p.zone)} />
          </clipPath>
        ))}
        {design.patterns.map((p, i) => (
          <PatternDef key={`p${i}`} id={`pt${uid}${i}`} layer={p} />
        ))}
        <filter id={ds} x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.6" floodColor="#000" floodOpacity="0.35" />
        </filter>
        <filter id={`blur${uid}`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`light${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.30" />
          <stop offset="0.38" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.30" />
        </linearGradient>
        <linearGradient id={`side${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.22" />
          <stop offset="0.12" stopColor="#000" stopOpacity="0" />
          <stop offset="0.85" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={`sole${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
        <radialGradient id={`gr${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#000" stopOpacity="0.18" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {title ? <title>{title}</title> : null}

      {shadow ? <ellipse cx="410" cy="362" rx="380" ry="18" fill={`url(#gr${uid})`} /> : null}

      {/* inner lining and tongue sit behind the upper */}
      <path d={g.lining} fill={liningCol} />
      <g onClick={click("tongue")} style={{ cursor }}>
        <path d={g.tongue} fill={c.tongue} stroke="rgba(0,0,0,0.45)" strokeWidth="1.6" />
        <path d={g.tongue} fill={`url(#light${uid})`} />
        <g transform={`rotate(${g.tongueLabel[2]} ${g.tongueLabel[0]} ${g.tongueLabel[1]})`}>
          <rect x={g.tongueLabel[0] - 13} y={g.tongueLabel[1] - 8} width="26" height="16" rx="3" fill={isDark(c.tongue) ? "#f4f1ea" : "#141414"} />
          <rect x={g.tongueLabel[0] - 8} y={g.tongueLabel[1] - 2} width="16" height="1.8" fill={isDark(c.tongue) ? "#141414" : "#f4f1ea"} opacity="0.8" />
          <rect x={g.tongueLabel[0] - 8} y={g.tongueLabel[1] + 2} width="10" height="1.8" fill={isDark(c.tongue) ? "#141414" : "#f4f1ea"} opacity="0.8" />
        </g>
      </g>

      {/* upper */}
      <g clipPath={`url(#${clip})`}>
        <path d={g.outline} fill={c.upper} onClick={click("upper")} style={{ cursor }} />
        <g filter={`url(#${ds})`}>
          <path d={g.quarter} fill={c.quarter} onClick={click("quarter")} style={{ cursor }} />
        </g>
        <g filter={`url(#${ds})`}>
          <path d={g.toe} fill={c.toe} onClick={click("toe")} style={{ cursor }} />
        </g>
        {/* toe perforations */}
        <g clipPath={`url(#toe${uid})`} style={{ pointerEvents: "none" }}>
          {perforations().map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.7" fill={isDark(c.toe) ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)"} />
          ))}
        </g>
        <g filter={`url(#${ds})`}>
          <path d={g.heel} fill={c.heel} onClick={click("heel")} style={{ cursor }} />
        </g>

        {design.patterns.map((p, i) => (
          <g key={`pl${i}`} clipPath={`url(#z${uid}${i})`} opacity={p.opacity} style={{ pointerEvents: "none" }}>
            <PatternFill layer={p} patternId={`pt${uid}${i}`} seed={design.seed + i * 101} />
          </g>
        ))}

        <g filter={`url(#${ds})`}>
          <path d={g.accent} fill={c.accent} stroke={edge(c.accent)} strokeWidth="1.2" onClick={click("accent")} style={{ cursor }} />
        </g>
        <g filter={`url(#${ds})`}>
          <path d={g.eyestay} fill={c.eyestay} stroke={edge(c.eyestay)} strokeWidth="1.2" onClick={click("eyestay")} style={{ cursor }} />
        </g>
        <path d={g.collar} fill={c.collar} onClick={click("collar")} style={{ cursor }} />
        <path d={g.collar} fill="#000" opacity="0.08" style={{ pointerEvents: "none" }} />

        {/* stitching */}
        {g.stitches.map((s, i) => (
          <path key={i} d={s} fill="none" stroke={thread(c.upper)} strokeWidth="1.3" strokeDasharray="4 4" style={{ pointerEvents: "none" }} />
        ))}
        {/* vamp creases */}
        <path d="M560 252 C585 262 598 280 600 300" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="2" style={{ pointerEvents: "none" }} />
        <path d="M530 246 C556 258 568 274 572 296" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="2" style={{ pointerEvents: "none" }} />

        {/* lighting */}
        <rect x="0" y="0" width="800" height="312" fill={`url(#light${uid})`} style={{ pointerEvents: "none" }} />
        <rect x="0" y="0" width="800" height="312" fill={`url(#side${uid})`} style={{ pointerEvents: "none" }} />
        <ellipse cx="680" cy="262" rx="60" ry="9" fill="#fff" opacity="0.28" filter={`url(#blur${uid})`} style={{ pointerEvents: "none" }} />

        {highlight && highlight !== "laces" && highlight !== "midsole" && highlight !== "outsole" && highlight !== "tongue" ? (
          <path d={zonePath(highlight as Zone)} fill="none" stroke="#ff5a1f" strokeWidth="5" strokeDasharray="10 6" style={{ pointerEvents: "none" }} />
        ) : null}
      </g>

      {/* outline */}
      <path d={g.outline} fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth="2" style={{ pointerEvents: "none" }} />

      {/* eyelets and laces */}
      <g onClick={click("laces")} style={{ cursor }}>
        {g.eyelets.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4.4" fill="#1a1a1a" />
            <circle cx={x} cy={y} r="4.4" fill="none" stroke={isDark(c.eyestay) ? "#9a9790" : "#cfcac0"} strokeWidth="1.6" />
          </g>
        ))}
        {g.eyelets.slice(0, -1).map(([x, y], i) => {
          const x2 = x + 17;
          const y2 = y - 19;
          return (
            <g key={`l${i}`}>
              <line x1={x} y1={y} x2={x2} y2={y2} stroke="rgba(0,0,0,0.45)" strokeWidth="9" strokeLinecap="round" />
              <line x1={x} y1={y} x2={x2} y2={y2} stroke={c.laces} strokeWidth="6.4" strokeLinecap="round" />
              <line x1={x + 1.5} y1={y - 2.5} x2={x2 - 1} y2={y2 + 1} stroke="#fff" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          );
        })}
        <LaceBow x={g.bow[0]} y={g.bow[1]} color={c.laces} />
      </g>

      {/* sole */}
      <g onClick={click("midsole")} style={{ cursor }}>
        <path d={MIDSOLE} fill={c.midsole} stroke="rgba(0,0,0,0.5)" strokeWidth="1.8" />
        <path d={MIDSOLE} fill={`url(#sole${uid})`} />
        <path d="M60 311 L762 309" stroke={thread(c.midsole)} strokeWidth="1.3" strokeDasharray="4 4" />
        <path d="M54 326 L772 324" stroke="rgba(0,0,0,0.14)" strokeWidth="2" />
      </g>
      <g onClick={click("outsole")} style={{ cursor }}>
        <path d={OUTSOLE} fill={c.outsole} stroke="rgba(0,0,0,0.55)" strokeWidth="1.8" />
        {Array.from({ length: 36 }).map((_, i) => (
          <rect key={i} x={86 + i * 18} y={343} width="7" height="7" rx="1" fill="rgba(0,0,0,0.22)" />
        ))}
      </g>

      {highlight === "midsole" || highlight === "outsole" ? (
        <path d={highlight === "midsole" ? MIDSOLE : OUTSOLE} fill="none" stroke="#ff5a1f" strokeWidth="4" strokeDasharray="10 6" />
      ) : null}
      {highlight === "tongue" ? <path d={g.tongue} fill="none" stroke="#ff5a1f" strokeWidth="4" strokeDasharray="10 6" /> : null}
      {highlight === "laces"
        ? g.eyelets.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill="none" stroke="#ff5a1f" strokeWidth="2.5" strokeDasharray="5 3" />)
        : null}

      {design.text.value.trim() ? <TextLayer design={design} g={g} clip={clip} /> : null}
    </svg>
  );
}

function LaceBow({ x, y, color }: { x: number; y: number; color: string }) {
  const loops = [
    `M${x} ${y} C ${x - 30} ${y - 30} ${x - 52} ${y - 6} ${x - 30} ${y + 4} C ${x - 18} ${y + 8} ${x - 6} ${y + 4} ${x} ${y}`,
    `M${x} ${y} C ${x + 18} ${y - 36} ${x + 48} ${y - 22} ${x + 34} ${y - 2} C ${x + 26} ${y + 8} ${x + 10} ${y + 6} ${x} ${y}`,
  ];
  const ends = [
    `M${x} ${y} C ${x - 10} ${y + 24} ${x - 28} ${y + 40} ${x - 30} ${y + 62}`,
    `M${x} ${y} C ${x + 14} ${y + 22} ${x + 20} ${y + 44} ${x + 34} ${y + 58}`,
  ];
  return (
    <g>
      {[...loops, ...ends].map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="7.5" strokeLinecap="round" />
          <path d={d} fill="none" stroke={color} strokeWidth="5.2" strokeLinecap="round" />
        </g>
      ))}
      <rect x={x - 33} y={y + 60} width="7" height="14" rx="2" fill="#2a2a2a" transform={`rotate(10 ${x - 30} ${y + 66})`} />
      <rect x={x + 31} y={y + 56} width="7" height="14" rx="2" fill="#2a2a2a" transform={`rotate(-30 ${x + 34} ${y + 62})`} />
      <circle cx={x} cy={y} r="5" fill={color} stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
    </g>
  );
}

function perforations(): [number, number][] {
  const out: [number, number][] = [];
  for (let row = 0; row < 5; row++) {
    for (let x = 640 + (row % 2) * 6; x < 770; x += 12) out.push([x, 262 + row * 9]);
  }
  return out;
}

function TextLayer({ design, g, clip }: { design: Design; g: Geometry; clip: string }) {
  const t = design.text;
  const f = FONT[t.font] || FONT.block;
  const [x, y, w] = g.text[t.zone];
  const len = Math.max(1, t.value.length);
  const size = Math.min(t.zone === "toe" ? 20 : 34, (w / len) * 1.6);
  const rotate = t.zone === "heel" ? `rotate(-80 ${x} ${y})` : t.zone === "toe" ? `rotate(-12 ${x} ${y})` : undefined;
  return (
    <g clipPath={`url(#${clip})`} style={{ pointerEvents: "none" }}>
      <text x={x} y={y} transform={rotate} textAnchor="middle" fill={t.color} fontFamily={f.family} fontWeight={f.weight} fontStyle={f.style} fontSize={size} letterSpacing={f.spacing}>
        {t.value}
      </text>
    </g>
  );
}

function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const gg = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * gg + 0.0722 * b < 110;
}

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// ---------- Patterns ----------

function PatternDef({ id, layer }: { id: string; layer: PatternLayer }) {
  const s = 40 * layer.scale;
  const col = layer.color;
  switch (layer.type) {
    case "stripes":
      return (
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width={s / 2.6} height={s} fill={col} />
        </pattern>
      );
    case "dots":
      return (
        <pattern id={id} width={s * 0.7} height={s * 0.7} patternUnits="userSpaceOnUse">
          <circle cx={s * 0.35} cy={s * 0.35} r={s * 0.13} fill={col} />
        </pattern>
      );
    case "checker":
      return (
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
          <rect width={s / 2} height={s / 2} fill={col} />
          <rect x={s / 2} y={s / 2} width={s / 2} height={s / 2} fill={col} />
        </pattern>
      );
    case "waves":
      return (
        <pattern id={id} width={s * 1.6} height={s * 0.6} patternUnits="userSpaceOnUse">
          <path d={`M0 ${s * 0.3} Q ${s * 0.4} 0 ${s * 0.8} ${s * 0.3} T ${s * 1.6} ${s * 0.3}`} fill="none" stroke={col} strokeWidth={s * 0.09} />
        </pattern>
      );
    case "stars":
      return (
        <pattern id={id} width={s * 1.4} height={s * 1.4} patternUnits="userSpaceOnUse">
          <path d={starPath(s * 0.35, s * 0.35, s * 0.2)} fill={col} />
          <path d={starPath(s * 1.05, s * 1.0, s * 0.11)} fill={col} />
          <circle cx={s * 1.1} cy={s * 0.3} r={s * 0.04} fill={col} />
          <circle cx={s * 0.3} cy={s * 1.15} r={s * 0.05} fill={col} />
        </pattern>
      );
    case "triangles":
      return (
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
          <path d={`M0 ${s} L${s / 2} ${s / 2} L${s} ${s} Z`} fill={col} />
          <path d={`M${s / 2} 0 L${s * 0.75} ${s * 0.25} L${s / 2} ${s / 2} L${s / 4} ${s / 4} Z`} fill={col} opacity="0.6" />
        </pattern>
      );
    case "petals":
      return (
        <pattern id={id} width={s * 1.3} height={s * 1.3} patternUnits="userSpaceOnUse">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={s * 0.65} cy={s * 0.42} rx={s * 0.12} ry={s * 0.24} fill={col} transform={`rotate(${a} ${s * 0.65} ${s * 0.65})`} />
          ))}
          <circle cx={s * 0.65} cy={s * 0.65} r={s * 0.08} fill="#ffcc29" />
        </pattern>
      );
    case "paisley":
      return (
        <pattern id={id} width={s * 1.5} height={s * 1.2} patternUnits="userSpaceOnUse">
          <path
            d={`M${s * 0.5} ${s * 0.9} C ${s * 0.1} ${s * 0.85} ${s * 0.15} ${s * 0.3} ${s * 0.55} ${s * 0.3} C ${s * 0.85} ${s * 0.3} ${s * 0.95} ${s * 0.6} ${s * 0.8} ${s * 0.75} C ${s * 0.95} ${s * 0.45} ${s * 1.05} ${s * 0.15} ${s * 1.2} ${s * 0.1} C ${s * 1.05} ${s * 0.4} ${s * 1.0} ${s * 0.9} ${s * 0.5} ${s * 0.9} Z`}
            fill="none"
            stroke={col}
            strokeWidth={s * 0.06}
          />
          <circle cx={s * 0.55} cy={s * 0.6} r={s * 0.1} fill={col} />
          <circle cx={s * 1.3} cy={s * 0.95} r={s * 0.05} fill={col} />
        </pattern>
      );
    case "speed":
      return (
        <pattern id={id} width={s * 3} height={s * 0.8} patternUnits="userSpaceOnUse">
          <rect x={s * 0.2} y={s * 0.2} width={s * 1.6} height={s * 0.07} fill={col} />
          <rect x={s * 1.4} y={s * 0.55} width={s * 1.2} height={s * 0.05} fill={col} />
        </pattern>
      );
    case "hearts":
      return (
        <pattern id={id} width={s * 1.2} height={s * 1.1} patternUnits="userSpaceOnUse">
          <path d={heartPath(s * 0.35, s * 0.3, s * 0.24)} fill={col} />
          <path d={heartPath(s * 0.95, s * 0.82, s * 0.14)} fill={col} opacity="0.75" />
        </pattern>
      );
    case "lightning":
      return (
        <pattern id={id} width={s * 1.4} height={s * 1.6} patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
          <path d={`M${s * 0.5} 0 L${s * 0.2} ${s * 0.75} L${s * 0.45} ${s * 0.75} L${s * 0.3} ${s * 1.5} L${s * 0.85} ${s * 0.6} L${s * 0.58} ${s * 0.6} L${s * 0.8} 0 Z`} fill={col} />
        </pattern>
      );
    case "chevron":
      return (
        <pattern id={id} width={s} height={s * 0.7} patternUnits="userSpaceOnUse">
          <path d={`M0 ${s * 0.45} L${s / 2} 0 L${s} ${s * 0.45} L${s} ${s * 0.65} L${s / 2} ${s * 0.2} L0 ${s * 0.65} Z`} fill={col} />
        </pattern>
      );
    case "mandala":
      return (
        <pattern id={id} width={s * 1.8} height={s * 1.8} patternUnits="userSpaceOnUse">
          {Array.from({ length: 8 }).map((_, k) => (
            <ellipse key={k} cx={s * 0.9} cy={s * 0.5} rx={s * 0.1} ry={s * 0.32} fill="none" stroke={col} strokeWidth={s * 0.05} transform={`rotate(${k * 45} ${s * 0.9} ${s * 0.9})`} />
          ))}
          <circle cx={s * 0.9} cy={s * 0.9} r={s * 0.14} fill={col} />
          <circle cx={s * 0.9} cy={s * 0.9} r={s * 0.75} fill="none" stroke={col} strokeWidth={s * 0.03} strokeDasharray={`${s * 0.06} ${s * 0.08}`} />
        </pattern>
      );
    default:
      return null;
  }
}

function heartPath(cx: number, cy: number, r: number) {
  return `M${cx} ${cy + r * 0.9} C ${cx - r * 1.6} ${cy - r * 0.2} ${cx - r * 0.6} ${cy - r * 1.4} ${cx} ${cy - r * 0.45} C ${cx + r * 0.6} ${cy - r * 1.4} ${cx + r * 1.6} ${cy - r * 0.2} ${cx} ${cy + r * 0.9} Z`;
}

function PatternFill({ layer, patternId, seed }: { layer: PatternLayer; patternId: string; seed: number }) {
  const col = layer.color;
  const r = rng(seed);
  if (layer.type === "drip") {
    const drips = [];
    for (let x = 40; x < 780; x += 26 + r() * 20) {
      const len = (40 + r() * 110) * layer.scale;
      const w = 10 + r() * 14;
      drips.push(
        <g key={x}>
          <rect x={x} y={0} width={w} height={150 + len} rx={w / 2} fill={col} />
          <circle cx={x + w / 2} cy={150 + len} r={w * 0.65} fill={col} />
        </g>,
      );
    }
    return (
      <g>
        <rect x="0" y="0" width="800" height="160" fill={col} />
        {drips}
      </g>
    );
  }
  if (layer.type === "splatter") {
    const dots = [];
    for (let i = 0; i < 160; i++) {
      const cx = r() * 800;
      const cy = 40 + r() * 270;
      const rr = (r() < 0.85 ? 1.5 + r() * 4 : 6 + r() * 10) * layer.scale;
      dots.push(<circle key={i} cx={cx} cy={cy} r={rr} fill={col} />);
    }
    return <g>{dots}</g>;
  }
  if (layer.type === "flames") {
    const flames = [];
    for (let x = 560; x > 40; x -= 46 * layer.scale) {
      const h = 60 + r() * 70;
      const y0 = 306;
      flames.push(
        <path
          key={x}
          d={`M${x} ${y0} C ${x - 40} ${y0 - h * 0.6} ${x + 30} ${y0 - h * 0.5} ${x - 30 - h * 0.6} ${y0 - h} C ${x + 10} ${y0 - h * 0.7} ${x + 50} ${y0 - h * 0.4} ${x + 46} ${y0} Z`}
          fill={col}
        />,
      );
    }
    return <g>{flames}</g>;
  }
  return <rect x="0" y="0" width="800" height="312" fill={`url(#${patternId})`} />;
}

function starPath(cx: number, cy: number, R: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? R : R * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${cx + rad * Math.cos(a)} ${cy + rad * Math.sin(a)}`);
  }
  return "M" + pts.join(" L") + " Z";
}
