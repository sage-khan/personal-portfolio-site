import { Card, CtaBand, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Support my work",
  description:
    "Support the free SageQuest episodes, essays and courses on Patreon, and get early videos, live Q&A sessions and behind-the-scenes notes.",
  path: "/support/",
  og: "support",
});

// Patreon tiers as planned. The monthly amounts are shown only when site.showPrices is true.
const tiers = [
  { name: "Reader", eur: 5, gets: ["Every paid article as it goes out", "Uncut recordings, slides and notes", "Videos 48 hours early", "The members' chat"] },
  { name: "Sitting", eur: 15, gets: ["Everything in Reader", "The weekly live sitting and its replays", "One question of yours answered each month"] },
  { name: "Circle", eur: 60, gets: ["Everything in Sitting", "A monthly small-group call, ten members at most", "A written review of one piece of your work each month"] },
];

export default function Support() {
  const live = site.patreon.live;
  return (
    <>
      <PageHeader
        kicker="Support"
        title="Keep the free work coming"
        intro={
          <p>
            The essays, episodes and the Linux course are free and will stay free. If they help you, a small monthly
            contribution pays for the hosting, the editing and the time it takes to get the facts right.
          </p>
        }
      >
        {live ? (
          <GroundButton href={site.patreon.url}>Join on Patreon</GroundButton>
        ) : (
          <p className="rounded-md border border-line/50 px-4 py-3 text-sm text-white/85">
            The Patreon page opens soon. Subscribe to the newsletter to hear when it does.
          </p>
        )}
      </PageHeader>

      <Section kicker="Tiers" title="What members get">
        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <Card key={t.name}>
              <h2 className="text-lg font-bold">{t.name}</h2>
              {site.showPrices && <p className="mt-1 text-sm font-semibold text-accent">EUR {t.eur} a month</p>}
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted">
                {t.gets.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint title="Other ways to help">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Subscribe to the <TextLink href={`${links.substack}/subscribe`}>newsletter</TextLink> and the{" "}
            <TextLink href={links.youtube}>YouTube channel</TextLink>.
          </li>
          <li>Share an essay or an episode with one person who would find it useful.</li>
          <li>
            Star or contribute to <TextLink href={links.farocast}>FaroCast</TextLink> and the other{" "}
            <TextLink href="/open-source/">open-source tools</TextLink>.
          </li>
          <li>
            Hire me, or point someone my way. <TextLink href="/work-with-me/">See the packages</TextLink>.
          </li>
        </ul>
      </Section>

      <CtaBand
        title="Hear when it opens"
        text="The newsletter is the first place I announce new courses, episodes and the Patreon page."
        primary={{ href: `${links.substack}/subscribe`, label: "Subscribe" }}
      />
    </>
  );
}
