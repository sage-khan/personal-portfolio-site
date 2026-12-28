"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import type { Highlight } from "@/data/highlights";

/** The numbers band of the home page. Each number opens a small dialog with the items behind it. */
export default function Highlights({ items }: { items: Highlight[] }) {
  const [open, setOpen] = useState<Highlight | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section className="border-b border-panel-border bg-panel">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-8 lg:grid-cols-4">
        {items.map((h) => (
          <li key={h.id}>
            <button
              type="button"
              onClick={() => setOpen(h)}
              aria-haspopup="dialog"
              className="group flex w-full items-baseline gap-3 rounded-lg border border-transparent px-3 py-3 text-left transition-colors hover:border-panel-border hover:bg-soft"
            >
              <span className="display text-5xl text-accent">{h.value}</span>
              <span className="text-lg font-semibold">{h.label}</span>
              <ArrowUpRight size={16} className="ml-auto text-muted group-hover:text-accent" aria-hidden />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === ref.current && setOpen(null)}
        className="m-auto w-[min(92vw,28rem)] rounded-xl border border-panel-border bg-panel p-0 text-foreground backdrop:bg-black/50"
      >
        {open && (
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-xl font-bold">
                <span className="display text-accent">{open.value}</span> {open.label}
              </h2>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="rounded-md p-1 text-muted hover:text-accent">
                <X size={20} aria-hidden />
              </button>
            </div>
            <ul className="mt-4 divide-y divide-panel-border">
              {open.items.map((i) => (
                <li key={i.name} className="py-3">
                  {i.url ? (
                    <a href={i.url} target="_blank" rel="noreferrer" className="font-semibold hover:text-accent hover:underline">
                      {i.name}
                    </a>
                  ) : (
                    <span className="font-semibold">{i.name}</span>
                  )}
                  <p className="text-sm text-muted">{i.note}</p>
                </li>
              ))}
            </ul>
            {open.more && (
              <Link href={open.more.href} className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">
                {open.more.label}
              </Link>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
