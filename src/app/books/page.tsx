import { Card, CtaBand, PageHeader, Section, Tag, TextLink } from "@/components/ui";
import { books } from "@/data/books";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Books",
  description:
    "Books by Sage Khan: Open for Business (Taylor & Francis), Third-Party Risk Assessment with AI (Routledge), Warrior | Philosopher, and the forthcoming Coder with Vibes and Creative Capital.",
  path: "/books/",
  og: "books",
});

export default function Books() {
  const published = books.filter((b) => b.status === "Published");
  const coming = books.filter((b) => b.status === "Forthcoming");
  return (
    <>
      <PageHeader
        kicker="Books"
        title="Books"
        intro={
          <p>
            Three published, two on the way. Most are about technology and how companies use it. One is a novel about a
            fighter and his family.
          </p>
        }
      />
      {[
        { title: "Published", list: published },
        { title: "Forthcoming", list: coming },
      ].map((group, gi) => (
        <Section key={group.title} title={group.title} tint={gi === 1}>
          <div className="grid gap-6 md:grid-cols-2">
            {group.list.map((b) => (
              <Card key={b.id} className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag>{b.publisher}</Tag>
                  <Tag>{b.date}</Tag>
                </div>
                <h2 className="mt-3 text-xl font-bold">{b.title}</h2>
                {b.subtitle && <p className="text-sm text-muted">{b.subtitle}</p>}
                {b.coAuthors && <p className="mt-1 text-sm text-muted">With {b.coAuthors.join(" and ")}</p>}
                <p className="mt-3 flex-1 text-sm leading-relaxed">{b.blurb}</p>
                {b.url && (
                  <p className="mt-4">
                    <TextLink href={b.url}>{b.status === "Published" ? "Get the book" : "Publisher page"}</TextLink>
                  </p>
                )}
              </Card>
            ))}
          </div>
        </Section>
      ))}
      <CtaBand
        title="Book Talks and Workshops"
        text="Open for Business and Coder with Vibes work well as a talk or a half-day workshop for engineering and leadership teams."
        primary={{ href: "/speaking/", label: "Speaking" }}
      />
    </>
  );
}
