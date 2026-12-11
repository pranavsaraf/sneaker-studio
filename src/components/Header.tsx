import Link from "next/link";
import { BRAND } from "@/lib/config";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="group flex items-center gap-1.5 text-2xl font-black lowercase tracking-tighter">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-volt text-sm text-ink transition-transform group-hover:rotate-90">✦</span>
          <span>
            {BRAND.name.toLowerCase()}
            <span className="text-signal">.</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/drops" className="rounded-full px-3 py-2 text-muted hover:text-bone">Drops</Link>
          <Link href="/how-it-works" className="hidden rounded-full px-3 py-2 text-muted hover:text-bone sm:block">How it works</Link>
          <Link href="/my-designs" className="hidden rounded-full px-3 py-2 text-muted hover:text-bone sm:block">My designs</Link>
          <Link href="/studio" className="btn btn-primary !px-4 !py-2 text-sm shadow-[3px_3px_0_#f2efe9]">Create ✦</Link>
        </nav>
      </div>
    </header>
  );
}
