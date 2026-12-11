import type { Metadata } from "next";
import { BRAND } from "@/lib/config";

export const metadata: Metadata = { title: "Policies" };

const SECTIONS: { id: string; title: string; body: string[] }[] = [
  {
    id: "preview",
    title: "Preview promise",
    body: [
      "Your finished pair will match the approved design's layout, motifs and colour families.",
      "Every pair is painted by hand, so exact shades, line weight and fine texture can differ slightly from the on-screen preview. Screens also show colour differently.",
      "If any element of your design can't be painted well on your shoe, we tell you and agree a change in your quote before you pay — never after.",
    ],
  },
  {
    id: "refunds",
    title: "Cancellations, refunds and remakes",
    body: [
      "Quotes are free. You pay only when you approve the artist-reviewed quote.",
      "You can cancel for a full refund until painting starts. Once painting has started, custom pairs can't be cancelled, returned or exchanged.",
      "If your pair arrives with a workmanship defect (peeling, smudging, a missed element from the approved design), message us within 7 days of delivery with photos. We'll repair or remake it at no cost.",
      "Normal wear, scuffs and fading on soles and midsoles over time are not defects.",
      "Refunds go back to the original payment method within 7 working days of approval.",
    ],
  },
  {
    id: "byos",
    title: "Bring-your-own-sneakers terms",
    body: [
      "Send new or lightly worn, clean pairs only. We inspect every pair on arrival and may decline pairs that won't hold paint.",
      "If a pair is declined, we return it and refund your payment minus shipping costs.",
      "We take care of your pair while it's with us. If it's damaged in our care, we cover it up to the value you declared when ordering.",
      "We're not responsible for pre-existing wear, hidden defects or sole separation that appears later.",
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    body: [
      "We ship across India with tracked courier partners. Shipping is included in your quoted price.",
      "Typical timeline after payment: 7–10 days for painting and checks, plus 2–6 days in transit. BYOS orders add the time for your pair to reach us.",
      "If a parcel is lost or arrives damaged, tell us within 48 hours of delivery with photos of the package.",
    ],
  },
  {
    id: "terms",
    title: "Terms and original-art policy",
    body: [
      `${BRAND.name} paints original artwork. We don't paint copyrighted characters, team crests, brand logos or likenesses of real people. Style-inspired requests (for example anime-style or racing-style) are turned into original designs.`,
      "By uploading an image, you confirm you own it or have permission to use it. We may decline any design.",
      `${BRAND.name} is an independent customisation studio and is not affiliated with, sponsored by or endorsed by any footwear brand whose shoes we customise.`,
      "Designs you create in the studio are yours to keep and share. We may show finished pairs in our gallery and social media only with your permission.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    body: [
      "Designs you save stay in your own browser. We don't use tracking cookies for advertising.",
      "When you request a quote, we collect your name, phone number, city, size and design details to prepare your quote and deliver your order. We collect your address only after you approve a quote.",
      "We share your details only with the artist painting your pair and our payment and courier partners, as needed to complete your order.",
      "We delete reference images 12 months after delivery unless you've agreed to feature your pair. You can ask us to delete your data at any time.",
    ],
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="eyebrow">Policies</p>
      <h1 className="display mt-3 text-5xl sm:text-6xl">The fine print</h1>
      <p className="mt-4 text-sm text-muted">Plain-language policies for {BRAND.name}. Last updated December 2026.</p>
      <div className="mt-10 space-y-12">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-20">
            <h2 className="text-2xl font-black">{s.title}</h2>
            <ul className="mt-4 space-y-3 text-bone/80">
              {s.body.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="text-signal">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section id="contact" className="scroll-mt-20">
          <h2 className="text-2xl font-black">Contact and grievances</h2>
          <p className="mt-4 text-bone/80">
            {BRAND.email ? <>Email <a className="underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>. </> : null}
            {BRAND.whatsapp ? <>WhatsApp <a className="underline" href={`https://wa.me/${BRAND.whatsapp}`}>+{BRAND.whatsapp}</a>. </> : null}
            We reply within 48 hours.
          </p>
        </section>
      </div>
    </div>
  );
}
