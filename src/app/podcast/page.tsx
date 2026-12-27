import { ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "The SageQuest Podcast",
  description:
    "The SageQuest Podcast: technology, philosophy, science, human behaviour and personal growth. On YouTube, with clips on Instagram, TikTok and Facebook.",
  path: "/podcast/",
  og: "podcast",
});

export default function Podcast() {
  const channels = [
    { name: "YouTube", handle: "@sagequestofficial", href: links.youtube, text: "Full episodes, explainers and course lessons." },
    { name: "Instagram", handle: "@thesagequest", href: links.instagram, text: "Short clips and quotes." },
    { name: "TikTok", handle: "@thesagequest", href: links.tiktok, text: "Short clips." },
    { name: "Facebook", handle: "thesagequest", href: links.facebook, text: "Clips and episode posts." },
    { name: "LinkedIn page", handle: "SageQuest", href: links.linkedinPage, text: "Episodes and articles for a work audience." },
    ...(site.mirrorsLive
      ? [
          { name: "Vimeo", handle: "sagequestofficial", href: links.vimeo, text: "A mirror of the full episodes." },
          { name: "Rumble", handle: "thesagequest", href: links.rumble, text: "A mirror of the full episodes." },
        ]
      : []),
  ];
  return (
    <>
      <PageHeader
        kicker="The SageQuest Podcast"
        title="Technology, philosophy and the people behind them"
        intro={
          <p>
            Conversations and solo episodes on AI, security, open source, science and the habits that keep a person honest
            at work. The same videos go up on several platforms, so nothing disappears when one of them changes its rules.
          </p>
        }
        image={{ src: "/images/portrait-bw.webp", alt: "Black and white portrait of Sage Khan" }}
      >
        <GroundButton href={links.youtube}>Watch on YouTube</GroundButton>
        <ButtonLink href={`${links.youtube}?sub_confirmation=1`} tone="ghost-light">
          Subscribe
        </ButtonLink>
      </PageHeader>

      <Section kicker="Where to watch" title="Channels">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((c) => (
            <Card key={c.name}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{c.name}</p>
              <p className="mt-1 font-bold">{c.handle}</p>
              <p className="mt-2 text-sm text-muted">{c.text}</p>
              <p className="mt-4">
                <TextLink href={c.href}>Open</TextLink>
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint kicker="Free course" title="Learn Linux with Rahim Ali">
        <div className="max-w-3xl">
          <p className="leading-relaxed">
            The Linux classes of my late mentor Rahim Ali are being turned into a free course on the channel, with the
            lesson notes and labs on GitHub.
          </p>
          <p className="mt-5">
            <ButtonLink href={links.linuxCourse}>Open the course</ButtonLink>
          </p>
        </div>
      </Section>

      <Section kicker="Support" title="Keep it free">
        <p className="max-w-3xl leading-relaxed">
          The episodes and courses stay free. If they help you, you can support the work and get early access and live
          sessions. <TextLink href="/support/">See how</TextLink>.
        </p>
      </Section>

      <CtaBand
        title="Want to be a guest, or sponsor an episode?"
        text="Send a short note about you and the conversation you have in mind."
        primary={{ href: `mailto:${site.email}?subject=${encodeURIComponent("Podcast: guest or sponsor")}`, label: "Get in touch" }}
      />
    </>
  );
}
