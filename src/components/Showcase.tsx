import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/Social";
import { appearances, featured } from "@/data/media";

export type Platform = { icon: string; name: string; text: string; href: string };

/** Platform cards: the logo, the name, one line, the whole card a link. */
export function PlatformCards({ items, cols = 4 }: { items: Platform[]; cols?: 3 | 4 }) {
  const grid = cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4";
  return (
    <ul className={`grid gap-4 ${grid}`}>
      {items.map((p) => (
        <li key={p.name}>
          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full items-start gap-4 rounded-lg border border-panel-border bg-panel p-5 transition-colors hover:border-accent"
          >
            <span className="rounded-md bg-soft p-3 text-accent">
              <BrandIcon name={p.icon} size={26} />
            </span>
            <span className="flex-1">
              <span className="flex items-center gap-1 font-bold group-hover:text-accent">
                {p.name} <ArrowUpRight size={14} aria-hidden />
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{p.text}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Featured On: one card per outlet, with each appearance linked. */
export function FeaturedCards() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {featured.map((f) => {
        const eps = f.ids.map((id) => appearances.find((a) => a.id === id)).filter((a) => a !== undefined);
        return (
          <li key={f.name} className="flex flex-col overflow-hidden rounded-lg border border-panel-border bg-panel">
            <a href={f.channel} target="_blank" rel="noreferrer" className="ground ground-grain group block px-5 py-6">
              <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-line">
                {f.kind}
                <BrandIcon name={f.icon} size={22} className="text-white/80 group-hover:text-line" />
              </span>
              <span className="display mt-3 block text-3xl leading-tight text-white">{f.name}</span>
              <span className="mt-1 block text-sm text-white/75">{f.show}</span>
            </a>
            <ul className="flex-1 space-y-2 p-5 text-sm">
              {eps.map((a) => {
                const href = a.url ?? a.article;
                return (
                  <li key={a.id}>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="font-semibold hover:text-accent hover:underline">
                        {a.title}
                      </a>
                    ) : (
                      <span className="font-semibold">{a.title}</span>
                    )}
                    <span className="text-muted">, {a.date}</span>
                  </li>
                );
              })}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
