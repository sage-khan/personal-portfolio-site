import { Card, CtaBand, PageHeader, Section, Tag } from "@/components/ui";
import { openSource } from "@/data/work";
import { links } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Open source",
  description:
    "Open-source tools by Sage Khan: FaroCast, Veritas AI DB, Symphysis, Text2OfficeProcessor, the CD Foundation DataOps landscape and a free Linux course.",
  path: "/open-source/",
  og: "open-source",
});

export default function OpenSource() {
  return (
    <>
      <PageHeader
        kicker="Open source"
        title="Tools I build and give away"
        intro={
          <p>
            Most of what I sell rests on open source, so I put work back. Several of them began as something I needed for my
            own research or publishing.
          </p>
        }
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {openSource.map((p) => (
            <Card key={p.name} className="flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold">{p.name}</h2>
                <Tag>{p.status}</Tag>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.what}</p>
              <p className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    {l.label}
                  </a>
                ))}
              </p>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand
        title="More on GitHub"
        text="Smaller tools, scripts and course material."
        primary={{ href: links.github, label: "github.com/sage-khan" }}
      />
    </>
  );
}
