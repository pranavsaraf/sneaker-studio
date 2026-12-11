import { Suspense } from "react";
import type { Metadata } from "next";
import Studio from "@/components/Studio";

export const metadata: Metadata = { title: "Design studio", description: "Design your custom sneakers and see them instantly." };

export default function StudioPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-muted">Loading studio…</div>}>
      <Studio />
    </Suspense>
  );
}
