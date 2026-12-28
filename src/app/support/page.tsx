import { BellRing, Handshake, Share2, Star } from "lucide-react";
import { ActionCard, Card, CtaBand, GroundButton, PageHeader, Section } from "@/components/ui";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Support my work",
  description:
    "Support the free SageQuest episodes, articles and courses on Patreon, and get early videos, live Q&A sessions and behind-the-scenes notes.",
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
        title="Keep the Free Work Coming"
        intro={
          <p>
            The articles, episodes and the Linux course are free and will stay free. If they help you, a small monthly
            contribution pays for the hosting, the editing and the time it takes to get the facts right.
          </p>
        }
      >
        {live ? (
          <GroundButton href={site.patreon.url}>Join</GroundButton>
        ) : (
          <p className="rounded-md border border-line/50 px-4 py-3 text-sm text-white/85">
            The Patreon page opens soon. Subscribe to the newsletter to hear when it does.
          </p>
        )}
      </PageHeader>

      <Section kicker="Membership" title="Tiers">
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

      <Section tint title="Other Ways">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ActionCard
            icon={BellRing}
            title="Subscribe"
            actions={[
              { label: "Newsletter", href: `${links.substack}/subscribe` },
              { label: "YouTube", href: links.youtube },
            ]}
          >
            New articles and episodes as they come out.
          </ActionCard>
          <ActionCard icon={Share2} title="Share" actions={[{ label: "Articles", href: "/writing/" }]}>
            Send an article or an episode to one person who would find it useful.
          </ActionCard>
          <ActionCard icon={Star} title="Contribute" actions={[{ label: "Tools", href: "/open-source/" }]}>
            Star or contribute to FaroCast and the other open-source tools.
          </ActionCard>
          <ActionCard icon={Handshake} title="Work together" actions={[{ label: "Services", href: "/work-with-me/" }]}>
            Hire me, or point someone my way.
          </ActionCard>
        </div>
      </Section>

      <CtaBand
        title="Hear When It Opens"
        text="The newsletter is the first place I announce new courses, episodes and the Patreon page."
        primary={{ href: `${links.substack}/subscribe`, label: "Subscribe" }}
      />
    </>
  );
}
