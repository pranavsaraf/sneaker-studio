import { NextResponse } from "next/server";

// Optional photo-real render with a Gemini image model. Off unless GEMINI_API_KEY is set
// (and NEXT_PUBLIC_AI_RENDER=1 shows the button). This is the only part of the site that can cost money.
export const maxDuration = 60;

const MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";

export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "AI render is not switched on yet." }, { status: 501 });
  let body: { image?: string; prompt?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const m = /^data:image\/png;base64,(.+)$/.exec(body.image || "");
  if (!m || m[1].length > 4_000_000) return NextResponse.json({ error: "Invalid image" }, { status: 400 });

  const instruction = [
    "Turn this flat sneaker design illustration into a realistic studio product photo of a hand-painted leather sneaker, side profile, on a plain light grey background.",
    "Keep the exact same shoe shape, panel layout, colours, patterns and any text. Do not add brand logos, characters or new text.",
    "Make the artwork look hand-painted with acrylic leather paint and a matte finish.",
    body.prompt ? `Customer idea for mood only: ${String(body.prompt).slice(0, 200)}` : "",
  ].join(" ");

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ parts: [{ text: instruction }, { inline_data: { mime_type: "image/png", data: m[1] } }] }],
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "The AI service is busy. Try again in a minute." }, { status: 502 });
  const j = await res.json();
  const parts = j?.candidates?.[0]?.content?.parts || [];
  const img = parts.find((p: { inlineData?: { data: string; mimeType: string } }) => p.inlineData)?.inlineData;
  if (!img) return NextResponse.json({ error: "No image came back. Try again." }, { status: 502 });
  return NextResponse.json({ image: `data:${img.mimeType};base64,${img.data}` });
}
