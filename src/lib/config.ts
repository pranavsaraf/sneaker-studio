// Central business settings. Change the brand name or prices here and the whole site updates.

// Accepts "9876543210", "+91 98765 43210", "09876543210" or "919876543210".
function normalizeWhatsapp(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length === 10) d = "91" + d;
  return d;
}

export const BRAND = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "Solekala",
  tagline: "Your imagination. Your sneakers.",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "",
  whatsapp: normalizeWhatsapp(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""), // stored as digits with country code, e.g. 919876543210
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  city: process.env.NEXT_PUBLIC_STUDIO_CITY || "India",
};

export type TierId = "accent" | "core" | "full";
export type ShoeSource = "byos" | "unbranded" | "nike";

export const TIERS: Record<
  TierId,
  { name: string; byosPrice: number; blurb: string; limits: string }
> = {
  accent: {
    name: "Accent",
    byosPrice: 2999,
    blurb: "A name, a date or one motif on one side.",
    limits: "Up to 3 paint colours, one side",
  },
  core: {
    name: "Core",
    byosPrice: 4999,
    blurb: "Artwork on both sides, built around one idea.",
    limits: "Up to 5 paint colours, both sides",
  },
  full: {
    name: "Full",
    byosPrice: 6999,
    blurb: "Full-upper artwork with blends and detail work.",
    limits: "6+ colours, patterns and fine detail",
  },
};

export const SOURCES: Record<
  ShoeSource,
  { name: string; short: string; addOn: number; note: string }
> = {
  byos: {
    name: "Bring your own sneakers",
    short: "Your pair",
    addOn: 0,
    note: "We arrange pickup of your clean, new or lightly worn pair.",
  },
  unbranded: {
    name: "We supply a white leather-look pair",
    short: "Studio white pair",
    addOn: 2000,
    note: "Bought for you after payment.",
  },
  nike: {
    name: "We supply a Nike Court Vision Low",
    short: "Nike Court Vision Low",
    addOn: 5000,
    note: "Bought new from an authorised seller after payment. We are not affiliated with Nike.",
  },
};

export function priceFor(tier: TierId, source: ShoeSource): number {
  // Supplied pairs start at the Core tier.
  const t = source !== "byos" && tier === "accent" ? "core" : tier;
  return TIERS[t].byosPrice + SOURCES[source].addOn;
}

export function inr(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
