import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="display text-6xl">Lost a lace?</h1>
      <p className="mt-4 text-muted">This page doesn&apos;t exist.</p>
      <Link href="/studio" className="btn btn-primary mt-8">Design a pair instead</Link>
    </div>
  );
}
