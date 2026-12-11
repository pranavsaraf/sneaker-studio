import { Suspense } from "react";
import type { Metadata } from "next";
import SharedDesign from "@/components/SharedDesign";

export const metadata: Metadata = { title: "Shared design" };

export default function Page() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-muted">Loading…</div>}>
      <SharedDesign />
    </Suspense>
  );
}
