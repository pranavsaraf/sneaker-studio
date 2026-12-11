# Sneaker studio (brand: Tuliko — from tūlikā, Sanskrit for the painter’s brush)

Custom-sneaker website: customers design a pair in a 2D studio, get four instant concepts from a sentence, a vibe and a reference photo, and send it for an artist-approved quote. Built to run at **₹0 per month**.

## What's inside

| Page | What it does |
| --- | --- |
| `/` | Landing page: hero, how it works, concept gallery, pricing, BYOS, FAQ |
| `/studio` | Design studio: idea → 4 concepts, colours per panel, 2 pattern layers, text, base model, live price, undo/redo, save, share link, PNG export, quote request |
| `/d?d=…` | Shared design view with paint list and "remix" |
| `/my-designs` | Designs and quote requests saved in the browser |
| `/how-it-works` | Order flow, BYOS eligibility, price table |
| `/policies` | Preview promise, refunds, BYOS terms, shipping, original-art policy, privacy |
| `/api/quote` | Receives quote requests; forwards to a Google Sheet if configured |
| `/api/render` | Optional AI photo-real render (off by default; the only part that can cost money) |

Prices and tiers live in `src/lib/config.ts`. The concept generator, original-art filter and paint palette are in `src/lib/design.ts`. The shoe drawings are in `src/components/Sneaker.tsx`.

### How quotes reach you (free)
1. Customer submits → `/api/quote` → (optional) Google Sheet row. See `docs/google-sheet-inbox.md`.
2. Customer taps **Send on WhatsApp**, which opens a chat with your number pre-filled with the request and a link to the design.

## Run locally
```bash
npm install
cp .env.example .env.local   # optional
npm run dev
```

## Deploy on Vercel (free Hobby plan)
1. vercel.com → **Add New → Project** → import this GitHub repo.
2. Framework: Next.js (auto-detected). No build settings to change.
3. Add environment variables (optional, can be done later): `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_INSTAGRAM_HANDLE`, `QUOTE_WEBHOOK_URL`, `QUOTE_WEBHOOK_SECRET`.
4. Deploy. Every push to `main` redeploys automatically.

> Vercel's Hobby plan is for personal, non-commercial use only. It's fine for building and testing. Before taking paid orders, move to Vercel Pro (about $20/month) or another host whose terms allow commercial use on its free tier, such as Cloudflare Workers via the OpenNext adapter (confirm the terms first).

## Costs
| Item | Cost |
| --- | --- |
| Hosting (Vercel Hobby) | ₹0 |
| Concept generator (runs in the browser) | ₹0 |
| Order inbox (Google Sheet + Apps Script) | ₹0 |
| WhatsApp hand-off | ₹0 |
| Custom domain | optional, about ₹800–1,000 a year |
| AI photo-real render | optional, about ₹3–6 per image, off by default |
