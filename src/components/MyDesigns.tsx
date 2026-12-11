"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Sneaker from "./Sneaker";
import { deleteDesign, listDesigns, listSubmissions, type SavedDesign, type Submission } from "@/lib/storage";
import { encodeDesign } from "@/lib/design";

export default function MyDesigns() {
  const [items, setItems] = useState<SavedDesign[] | null>(null);
  const [subs, setSubs] = useState<Submission[]>([]);
  useEffect(() => {
    setItems(listDesigns());
    setSubs(listSubmissions());
  }, []);
  if (items === null) return null;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="eyebrow">Saved on this device</p>
      <h1 className="display mt-3 text-5xl sm:text-6xl">My designs</h1>
      {items.length === 0 ? (
        <div className="card mt-8 p-8 text-center">
          <p className="text-muted">No saved designs yet.</p>
          <Link href="/studio" className="btn btn-primary mt-6">Design your first pair</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.id} className="card overflow-hidden">
              <Link href={`/studio?d=${encodeDesign(it.design)}&id=${it.id}`} className="block shoe-stage p-3">
                <Sneaker design={it.design} className="w-full" />
              </Link>
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-bold">{it.name}</p>
                  <p className="text-xs text-muted">{new Date(it.updatedAt).toLocaleDateString("en-IN")}</p>
                </div>
                <button
                  className="text-sm text-muted hover:text-signal"
                  onClick={() => {
                    deleteDesign(it.id);
                    setItems(listDesigns());
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {subs.length ? (
        <section className="mt-14">
          <h2 className="text-2xl font-black">Quote requests</h2>
          <ul className="mt-4 space-y-3">
            {subs.map((s) => (
              <li key={s.id} className="card flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-bold">{s.id}</p>
                  <p className="text-xs text-muted">{new Date(s.createdAt).toLocaleString("en-IN")}</p>
                </div>
                <a href={s.link} className="text-sm text-signal">View →</a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <p className="mt-10 text-xs text-muted">Designs are stored in this browser only. Use Share in the studio to move one to another device.</p>
    </div>
  );
}
