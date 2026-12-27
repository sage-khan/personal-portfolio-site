import { ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section, Tag } from "@/components/ui";
import PackageCard from "@/components/PackageCard";
import { appearances, talkTopics } from "@/data/media";
import { pkg } from "@/data/packages";
import { mailto } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Speaking and media",
  description:
    "Talks, panels and interviews by Sage Khan on AI security, open-source infrastructure, auditing AI and AI for wind energy. Appearances on News 99, NTN News, Cloud Native FM and the TBT podcast.",
  path: "/speaking/",
  og: "speaking",
});

export default function Speaking() {
  return (
    <>
      <PageHeader
        kicker="Speaking and media"
        title="Talks, panels and interviews"
        intro={
          <p>
            I speak to conferences, companies and universities about AI, security and open source, in English, Urdu and
            Spanish. I keep it concrete, with real systems, real failures and what to do on Monday.
          </p>
        }
        image={{ src: "/images/speaking-podium.webp", alt: "Sage Khan speaking at a podium" }}
      >
        <GroundButton href={mailto("Speaking enquiry")}>Speaking enquiry</GroundButton>
        <ButtonLink href={mailto("Media request")} tone="ghost-light">
          Media request
        </ButtonLink>
      </PageHeader>

      <Section kicker="Topics" title="What I talk about">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {talkTopics.map((t) => (
            <Card key={t.title}>
              <h3 className="font-bold">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
            </Card>
          ))}
          <PackageCard p={pkg("talk")} compact hideDetails />
        </div>
      </Section>

      <Section tint kicker="Appearances" title="On air and on stage">
        <ul className="divide-y divide-panel-border border-y border-panel-border">
          {appearances.map((a) => (
            <li key={a.id} className="grid gap-2 py-5 md:grid-cols-[8rem_1fr_auto] md:items-start md:gap-6">
              <div className="flex items-center gap-2 md:flex-col md:items-start">
                <span className="text-sm font-semibold">{a.date}</span>
                <Tag>{a.kind}</Tag>
              </div>
              <div>
                <p className="font-bold">{a.title}</p>
                <p className="text-sm text-accent">{a.outlet}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{a.summary}</p>
              </div>
              <div className="flex gap-4 text-sm font-semibold">
                {a.url && (
                  <a href={a.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    Watch or listen
                  </a>
                )}
                {a.article && (
                  <a href={a.article} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    Article
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Invite me to speak"
        text="Send the date, the audience and what you want them to leave with. I reply with a talk outline."
        primary={{ href: mailto("Speaking enquiry"), label: "Speaking enquiry" }}
      />
    </>
  );
}
