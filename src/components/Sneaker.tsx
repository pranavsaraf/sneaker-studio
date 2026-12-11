import { useId } from "react";
import type { Design, ModelId, PatternLayer, Zone, ColorPart } from "@/lib/design";
import { rng } from "@/lib/design";

// Side-profile sneaker templates (toe points right). Original drawings, no brand marks.
interface Geometry {
  outline: string;
  quarter: string;
  heel: string;
  toe: string;
  eyestay: string;
  accent: string;
  collar: string;
  tongue: string;
  laces: [number, number, number, number][];
  stitches: string[];
  text: { side: [number, number, number]; heel: [number, number, number]; toe: [number, number, number] };
}

const MIDSOLE = "M58 300 L742 300 C750 302 754 314 750 326 L746 338 L62 338 C54 330 52 312 58 300 Z";
const OUTSOLE = "M62 338 L746 338 C746 350 738 358 724 358 L80 358 C68 358 60 350 62 338 Z";

const LOW: Geometry = {
  outline:
    "M70 300 C60 250 66 190 92 150 C122 160 170 170 225 168 C262 166 287 150 306 128 L330 112 C346 105 361 110 367 122 L373 140 C432 170 520 200 600 222 C662 238 716 256 736 286 C742 296 741 300 735 300 Z",
  quarter: "M0 0 L335 0 C322 150 298 238 345 310 L0 310 Z",
  heel: "M0 0 L142 0 C128 120 118 222 152 310 L0 310 Z",
  toe: "M555 310 C566 258 622 222 700 236 L780 236 L780 310 Z",
  eyestay: "M318 108 L374 136 C442 172 506 198 580 216 L566 240 C494 220 424 192 352 160 L316 142 Z",
  accent: "M120 272 C222 250 332 212 470 222 C522 226 562 238 594 256 C542 252 472 250 402 258 C300 270 212 286 128 294 Z",
  collar: "M90 150 C122 160 170 170 225 168 C262 166 287 150 306 128 L314 142 C292 166 262 182 225 184 C170 186 118 178 88 168 Z",
  tongue: "M300 130 C306 100 328 82 352 84 C370 86 378 102 374 124 L367 122 C361 110 346 105 330 112 Z",
  laces: [
    [360, 128, 336, 150],
    [392, 146, 370, 168],
    [424, 162, 404, 184],
    [456, 176, 438, 198],
    [488, 188, 472, 210],
    [520, 198, 506, 220],
  ],
  stitches: [
    "M150 296 C124 214 132 120 146 60",
    "M342 296 C300 232 320 150 334 100",
    "M560 298 C570 260 620 230 696 240",
  ],
  text: { side: [235, 238, 150], heel: [112, 236, 90], toe: [665, 278, 80] },
};

const HIGH: Geometry = {
  outline:
    "M70 300 C56 230 58 140 78 60 C118 68 168 72 214 68 C242 66 264 60 284 52 L304 48 C322 46 334 56 336 72 L344 122 C424 168 522 200 600 222 C662 238 716 256 736 286 C742 296 741 300 735 300 Z",
  quarter: "M0 0 L345 0 C330 150 300 238 350 310 L0 310 Z",
  heel: "M0 0 L140 0 C126 120 116 222 150 310 L0 310 Z",
  toe: "M555 310 C566 258 622 222 700 236 L780 236 L780 310 Z",
  eyestay: "M286 50 L340 74 L350 132 C440 178 506 198 580 216 L566 240 C494 220 420 196 328 156 L310 100 Z",
  accent: "M118 262 C224 236 336 204 470 220 C522 226 562 238 594 256 C542 252 472 250 402 258 C300 270 212 284 126 290 Z",
  collar: "M76 60 C118 68 168 72 214 68 C242 66 264 60 284 52 L290 70 C266 80 242 86 214 88 C168 92 120 88 74 80 Z",
  tongue: "M276 56 C280 30 300 14 324 16 C342 18 350 34 346 56 L336 72 C332 58 318 48 304 48 Z",
  laces: [
    [326, 66, 302, 84],
    [332, 92, 310, 110],
    [340, 120, 318, 138],
    [378, 152, 356, 172],
    [418, 170, 398, 192],
    [458, 184, 440, 206],
    [498, 196, 482, 218],
  ],
  stitches: [
    "M148 296 C120 214 120 130 136 70",
    "M346 296 C300 232 318 150 330 90",
    "M560 298 C570 260 620 230 696 240",
  ],
  text: { side: [232, 230, 150], heel: [110, 200, 120], toe: [665, 278, 80] },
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
}

export default function Sneaker({ design, className, highlight, onZoneClick, title }: SneakerProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = GEOMETRY[design.model] || LOW;
  const c = design.colors;
  const clip = `u${uid}`;
  const click = (z: ColorPart) => (onZoneClick ? () => onZoneClick(z) : undefined);
  const cursor = onZoneClick ? "pointer" : undefined;
  const zonePath = (z: Zone): string | null => (z === "upper" ? null : (g as unknown as Record<string, string>)[z]);

  const zoneShape = (z: Zone) => {
    const d = zonePath(z);
    return d ? <path d={d} /> : <path d={g.outline} />;
  };

  const strokeFor = (hex: string) => (isDark(hex) ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.28)");

  return (
    <svg
      viewBox="0 0 800 400"
      className={className}
      role="img"
      aria-label={title || "Custom sneaker design"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={clip}>
          <path d={g.outline} />
        </clipPath>
        {design.patterns.map((p, i) => (
          <clipPath id={`z${uid}${i}`} key={`c${i}`}>
            {zoneShape(p.zone)}
          </clipPath>
        ))}
        {design.patterns.map((p, i) => (
          <PatternDef key={`p${i}`} id={`pt${uid}${i}`} layer={p} />
        ))}
        <linearGradient id={`sh${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id={`gr${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {title ? <title>{title}</title> : null}

      {/* ground shadow */}
      <ellipse cx="402" cy="366" rx="360" ry="20" fill={`url(#gr${uid})`} />

      {/* upper panels */}
      <g clipPath={`url(#${clip})`}>
        <path d={g.outline} fill={c.upper} onClick={click("upper")} style={{ cursor }} />
        <path d={g.quarter} fill={c.quarter} onClick={click("quarter")} style={{ cursor }} />
        <path d={g.toe} fill={c.toe} onClick={click("toe")} style={{ cursor }} />
        <path d={g.heel} fill={c.heel} onClick={click("heel")} style={{ cursor }} />

        {design.patterns.map((p, i) => (
          <g key={`pl${i}`} clipPath={`url(#z${uid}${i})`} opacity={p.opacity} style={{ pointerEvents: "none" }}>
            <PatternFill layer={p} patternId={`pt${uid}${i}`} seed={design.seed + i * 101} />
          </g>
        ))}

        <path d={g.accent} fill={c.accent} stroke={strokeFor(c.accent)} strokeWidth="1.5" onClick={click("accent")} style={{ cursor }} />
        <path d={g.eyestay} fill={c.eyestay} stroke={strokeFor(c.eyestay)} strokeWidth="1.5" onClick={click("eyestay")} style={{ cursor }} />
        <path d={g.collar} fill={c.collar} onClick={click("collar")} style={{ cursor }} />

        {/* stitching */}
        {g.stitches.map((s, i) => (
          <path key={i} d={s} fill="none" stroke={strokeFor(c.upper)} strokeWidth="1.6" strokeDasharray="5 5" style={{ pointerEvents: "none" }} />
        ))}
        {/* eyelets */}
        {g.laces.map(([x1, y1], i) => (
          <circle key={i} cx={x1 - 4} cy={y1 + 6} r="3.4" fill="none" stroke={strokeFor(c.eyestay)} strokeWidth="1.6" style={{ pointerEvents: "none" }} />
        ))}
        <rect x="0" y="0" width="800" height="310" fill={`url(#sh${uid})`} style={{ pointerEvents: "none" }} />

        {highlight && highlight !== "laces" && highlight !== "midsole" && highlight !== "outsole" ? (
          <path
            d={highlight === "upper" ? g.outline : (g as unknown as Record<string, string>)[highlight]}
            fill="none"
            stroke="#ff5a1f"
            strokeWidth="5"
            strokeDasharray="10 6"
            style={{ pointerEvents: "none" }}
          />
        ) : null}
      </g>

      {/* tongue sits above the collar line */}
      <path d={g.tongue} fill={c.tongue} stroke={strokeFor(c.tongue)} strokeWidth="1.5" onClick={click("tongue")} style={{ cursor }} />

      {/* outline */}
      <path d={g.outline} fill="none" stroke="rgba(0,0,0,0.55)" strokeWidth="2" style={{ pointerEvents: "none" }} />

      {/* laces */}
      <g onClick={click("laces")} style={{ cursor }}>
        {g.laces.map(([x1, y1, x2, y2], i) => (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(0,0,0,0.35)" strokeWidth="9" strokeLinecap="round" />
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.laces} strokeWidth="6.5" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* sole */}
      <path d={MIDSOLE} fill={c.midsole} stroke="rgba(0,0,0,0.45)" strokeWidth="2" onClick={click("midsole")} style={{ cursor }} />
      <path d="M70 318 L736 318" stroke={strokeFor(c.midsole)} strokeWidth="1.5" strokeDasharray="5 5" />
      <path d={OUTSOLE} fill={c.outsole} stroke="rgba(0,0,0,0.45)" strokeWidth="2" onClick={click("outsole")} style={{ cursor }} />

      {highlight === "midsole" || highlight === "outsole" ? (
        <path d={highlight === "midsole" ? MIDSOLE : OUTSOLE} fill="none" stroke="#ff5a1f" strokeWidth="4" strokeDasharray="10 6" />
      ) : null}
      {highlight === "laces"
        ? g.laces.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff5a1f" strokeWidth="2.5" strokeDasharray="6 4" />
          ))
        : null}

      {/* custom text */}
      {design.text.value.trim() ? <TextLayer design={design} g={g} clip={clip} /> : null}
    </svg>
  );
}

function TextLayer({ design, g, clip }: { design: Design; g: Geometry; clip: string }) {
  const t = design.text;
  const f = FONT[t.font] || FONT.block;
  const [x, y, w] = g.text[t.zone];
  const len = Math.max(1, t.value.length);
  const size = Math.min(t.zone === "toe" ? 22 : 34, (w / len) * 1.6);
  const rotate = t.zone === "heel" ? `rotate(-78 ${x} ${y})` : t.zone === "toe" ? `rotate(-14 ${x} ${y})` : undefined;
  return (
    <g clipPath={`url(#${clip})`} style={{ pointerEvents: "none" }}>
      <text
        x={x}
        y={y}
        transform={rotate}
        textAnchor="middle"
        fill={t.color}
        fontFamily={f.family}
        fontWeight={f.weight}
        fontStyle={f.style}
        fontSize={size}
        letterSpacing={f.spacing}
      >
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
          <path
            d={`M0 ${s * 0.3} Q ${s * 0.4} 0 ${s * 0.8} ${s * 0.3} T ${s * 1.6} ${s * 0.3}`}
            fill="none"
            stroke={col}
            strokeWidth={s * 0.09}
          />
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
            <ellipse
              key={a}
              cx={s * 0.65}
              cy={s * 0.42}
              rx={s * 0.12}
              ry={s * 0.24}
              fill={col}
              transform={`rotate(${a} ${s * 0.65} ${s * 0.65})`}
            />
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
    default:
      return null;
  }
}

function PatternFill({ layer, patternId, seed }: { layer: PatternLayer; patternId: string; seed: number }) {
  const col = layer.color;
  const r = rng(seed);
  if (layer.type === "drip") {
    const drips = [];
    for (let x = 40; x < 780; x += 26 + r() * 20) {
      const len = (40 + r() * 120) * layer.scale;
      const w = 10 + r() * 14;
      drips.push(
        <g key={x}>
          <rect x={x} y={0} width={w} height={60 + len} rx={w / 2} fill={col} />
          <circle cx={x + w / 2} cy={60 + len} r={w * 0.65} fill={col} />
        </g>,
      );
    }
    return (
      <g>
        <rect x="0" y="0" width="800" height="70" fill={col} />
        {drips}
      </g>
    );
  }
  if (layer.type === "splatter") {
    const dots = [];
    for (let i = 0; i < 140; i++) {
      const cx = r() * 800;
      const cy = 40 + r() * 270;
      const rr = (r() < 0.85 ? 1.5 + r() * 4 : 6 + r() * 10) * layer.scale;
      dots.push(<circle key={i} cx={cx} cy={cy} r={rr} fill={col} />);
    }
    return <g>{dots}</g>;
  }
  if (layer.type === "flames") {
    const flames = [];
    for (let x = 520; x > 40; x -= 46 * layer.scale) {
      const h = 60 + r() * 70;
      const y0 = 300;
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
  return <rect x="0" y="0" width="800" height="310" fill={`url(#${patternId})`} />;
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
