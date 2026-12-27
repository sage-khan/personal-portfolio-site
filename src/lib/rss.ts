// Reads the Substack and Medium feeds at build time. The site is a static export, so the lists are
// frozen into the HTML at each build; a nightly rebuild keeps them fresh (see DEPLOY.md).
// If a feed cannot be reached, the page falls back to the hand list in src/data/blogs.ts.

export type FeedItem = {
  title: string;
  url: string;
  date: string | null;
  summary: string;
  source: "Substack" | "Medium";
};

const FEEDS: { source: FeedItem["source"]; url: string }[] = [
  { source: "Substack", url: "https://sagequest.substack.com/feed" },
  { source: "Medium", url: "https://medium.com/feed/@sagequest" },
];

function unwrap(s: string | undefined): string {
  if (!s) return "";
  return s
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "")
    .trim();
}

function tag(block: string, name: string): string {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return unwrap(m?.[1]);
}

function plain(html: string, max = 220): string {
  const text = html
    .replace(/<figure[\s\S]*?<\/figure>/g, " ")
    .replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|&rsquo;/g, "\u2019")
    .replace(/&#8220;|&ldquo;/g, "\u201c")
    .replace(/&#8221;|&rdquo;/g, "\u201d")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    // Any other numeric entity, including ones the feed encodes twice (&amp;#8230;).
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/\s+/g, " ")
    // The site carries no em dashes, so feed text is normalised too.
    .replace(/\s*\u2014\s*/g, ", ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "\u2026";
}

async function readFeed(source: FeedItem["source"], url: string): Promise<FeedItem[]> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { "user-agent": "static-site-build" } });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.split("<item>").slice(1).map((chunk) => chunk.split("</item>")[0]);
    return items.map((it) => {
      const description = tag(it, "description");
      const content = tag(it, "content:encoded");
      const date = tag(it, "pubDate");
      return {
        title: plain(tag(it, "title"), 200),
        url: tag(it, "link").split("?")[0],
        date: date ? new Date(date).toISOString().slice(0, 10) : null,
        summary: plain(description || content),
        source,
      };
    });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

let cache: Promise<FeedItem[]> | null = null;

export function getArticles(): Promise<FeedItem[]> {
  if (!cache) {
    cache = Promise.all(FEEDS.map((f) => readFeed(f.source, f.url))).then((lists) =>
      lists.flat().sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")),
    );
  }
  return cache;
}
