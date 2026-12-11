import Link from "next/link";
import { BRAND } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="text-3xl font-black lowercase tracking-tighter">{BRAND.name.toLowerCase()}<span className="text-signal">.</span></p>
          <p className="mt-2 max-w-xs text-sm text-muted">From tūlikā, the painter’s brush. Custom sneakers designed by you and hand-painted by artists in India.</p>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-3">Explore</p>
          <ul className="space-y-2 text-muted">
            <li><Link href="/studio" className="hover:text-bone">Design studio</Link></li>
            <li><Link href="/drops" className="hover:text-bone">Drop 001</Link></li>
            <li><Link href="/how-it-works" className="hover:text-bone">How it works & BYOS</Link></li>
            <li><Link href="/my-designs" className="hover:text-bone">My designs</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-3">Policies</p>
          <ul className="space-y-2 text-muted">
            <li><Link href="/policies#preview" className="hover:text-bone">Preview promise</Link></li>
            <li><Link href="/policies#refunds" className="hover:text-bone">Refunds & remakes</Link></li>
            <li><Link href="/policies#shipping" className="hover:text-bone">Shipping</Link></li>
            <li><Link href="/policies#privacy" className="hover:text-bone">Privacy</Link></li>
            <li><Link href="/policies#terms" className="hover:text-bone">Terms & original-art policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-10 text-xs text-muted">
        © {new Date().getFullYear()} {BRAND.name}. We are not affiliated with any sneaker brand whose shoes we customise.
      </div>
    </footer>
  );
}
