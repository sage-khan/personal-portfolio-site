import { getArticles, type FeedItem } from "@/lib/rss";
import { BrandIcon } from "@/components/Social";
import { blogs } from "@/data/blogs";

function fallback(): FeedItem[] {
  return blogs
    .filter((b) => b.url)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .map((b) => ({
      title: b.title,
      url: b.url as string,
      date: b.date,
      summary: b.summary,
      source: (b.url as string).includes("medium.com") ? "Medium" : "Substack",
    }));
}

export async function loadArticles(): Promise<FeedItem[]> {
  const live = await getArticles();
  return live.length > 0 ? live : fallback();
}

function fmt(date: string | null) {
  if (!date) return "";
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default async function ArticleList({
  limit,
  compact = false,
  source,
}: {
  limit?: number;
  compact?: boolean;
  source?: FeedItem["source"];
}) {
  const loaded = await loadArticles();
  // Substack refuses some build machines (GitHub's runners among them). When the asked-for source is missing,
  // show the latest essays from the other feed, which carries the same pieces, rather than an empty block.
  const bySource = loaded.filter((a) => !source || a.source === source);
  const all = bySource.length > 0 ? bySource : loaded;
  // The same essay often appears on both Substack and Medium; keep the first copy of each title.
  const seen = new Set<string>();
  const items = all.filter((a) => {
    const k = a.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  const shown = limit ? items.slice(0, limit) : items;
  return (
    <ul className={compact ? "grid gap-4 md:grid-cols-3" : "divide-y divide-panel-border border-y border-panel-border"}>
      {shown.map((a) => (
        <li key={a.url} className={compact ? "rounded-lg border border-panel-border bg-panel p-5" : "py-5"}>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
            {a.source}
            {a.date ? ` \u00b7 ${fmt(a.date)}` : ""}
          </p>
          <a
            href={a.url}
            target="_blank"
            rel="noreferrer"
            className="mt-1 block font-bold leading-snug hover:text-accent"
          >
            {a.title}
          </a>
          {a.summary && <p className="mt-2 text-sm leading-relaxed text-muted">{a.summary}</p>}
        </li>
      ))}
    </ul>
  );
}

function key(url: string) {
  return url.replace("https://medium.com/@sagequest/", "https://sagequest.medium.com/").replace(/\/$/, "");
}

/** One scrollable shelf per platform, so a visitor sees what was written where. */
export async function PlatformShelves({ linkedin }: { linkedin: { title: string; date: string; url: string }[] }) {
  const loaded = await loadArticles();
  const extra = fallback();
  function pick(source: FeedItem["source"]) {
    const seen = new Set<string>();
    return [...loaded, ...extra]
      .filter((a) => a.source === source && a.url.includes(source === "Medium" ? "medium.com" : "substack.com"))
      .filter((a) => {
        const k = key(a.url);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  }
  const shelves = [
    { icon: "substack", name: "Substack", href: "https://sagequest.substack.com", items: pick("Substack") },
    { icon: "medium", name: "Medium", href: "https://sagequest.medium.com", items: pick("Medium") },
    {
      icon: "linkedin",
      name: "LinkedIn Newsletter",
      href: "https://www.linkedin.com/newsletters/sagequest-7419497749416513536",
      items: linkedin.map((l) => ({ ...l, summary: "", source: "Substack" as const })),
    },
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {shelves.map((s) => (
        <section key={s.name} className="flex flex-col overflow-hidden rounded-lg border border-panel-border bg-panel">
          <a href={s.href} target="_blank" rel="noreferrer" className="ground flex items-center gap-3 px-5 py-4 hover:text-line">
            <BrandIcon name={s.icon} size={22} />
            <span className="font-bold">{s.name}</span>
            <span className="ml-auto text-xs text-white/70">{s.items.length}</span>
          </a>
          <ul className="max-h-[26rem] flex-1 divide-y divide-panel-border overflow-y-auto px-5" tabIndex={0} aria-label={`${s.name} essays`}>
            {s.items.map((a) => (
              <li key={a.url} className="py-3">
                <a href={a.url} target="_blank" rel="noreferrer" className="font-semibold leading-snug hover:text-accent">
                  {a.title}
                </a>
                {a.date && <p className="mt-0.5 text-xs text-muted">{fmt(a.date)}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
