import { ButtonLink, Card, CtaBand, PageHeader, Section, Tag, TextLink } from "@/components/ui";
import { courses } from "@/data/work";
import { links } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Courses",
  description:
    "Video courses by Sage Khan: AI Algorithmic Auditing in Action with EC-Council Learning on CodeRed, more in production, and the free Learn Linux with Rahim Ali course.",
  path: "/courses/",
  og: "courses",
});

export default function Courses() {
  return (
    <>
      <PageHeader
        kicker="Courses"
        title="Learn at Your Own Pace"
        intro={
          <p>
            Recorded courses I have written and taught, and free material for anyone starting out. For live training for a
            team, see <TextLink href="/training/">corporate training</TextLink>.
          </p>
        }
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {courses.map((c) => (
            <Card key={c.title} className="flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-accent">{c.who}</p>
                <Tag>{c.status}</Tag>
              </div>
              <h2 className="mt-2 text-xl font-bold">{c.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.text}</p>
              {c.url && (
                <div className="mt-5">
                  <ButtonLink href={c.url}>{c.cta}</ButtonLink>
                </div>
              )}
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand
        title="New Lessons on the Channel"
        text="Free lessons and explainers go up on the SageQuest YouTube channel first."
        primary={{ href: links.youtube, label: "Open the channel" }}
      />
    </>
  );
}
