import Link from "next/link";
import { BRAND } from "@/lib/config";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-black tracking-tight uppercase">
          {BRAND.name}
          <span className="text-signal">.</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/how-it-works" className="hidden rounded-full px-3 py-2 text-muted hover:text-bone sm:block">How it works</Link>
          <Link href="/my-designs" className="hidden rounded-full px-3 py-2 text-muted hover:text-bone sm:block">My designs</Link>
          <Link href="/studio" className="btn btn-primary !px-4 !py-2 text-sm">Create</Link>
        </nav>
      </div>
    </header>
  );
}
