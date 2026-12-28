import Link from "next/link";
import { ArrowRight, BookOpen, Brain, Music, Waves } from "lucide-react";
import { ActionCard, Card, CtaBand, GroundButton, PageHeader, RoleLine, Section, TextLink } from "@/components/ui";
import { SocialIcons } from "@/components/Social";
import { achievements } from "@/data/work";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { asset } from "@/lib/asset";

export const metadata = pageMeta({
  title: "About",
  description:
    "Dan \u201cSage\u201d Khan: polyglot and polymath working where agentic AI, the semantic web, blockchain and cyber security meet. Author, rhetorician and host of the SageQuest podcast.",
  path: "/about/",
  og: "about",
});

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About"
        title="Dan &ldquo;Sage&rdquo; Khan"
        intro={
          <>
            <RoleLine className="mb-5" />
            <p>
              A polyglot and polymath with a wide mix of skills and experience. My career started in naval operations,
              moved through security for communications and infrastructure, then cyber security, and from there to AI.
            </p>
            <p className="mt-4">
              Today I work where cyber security, agentic AI, the semantic web, blockchain and explainable AI meet. I started
              SageQuest to go deeper into the digital and physical worlds, and to bring education, psychology and philosophy
              into the conversation.
            </p>
          </>
        }
        image={{ src: "/images/headshot-white.webp", alt: "Portrait of Sage Khan in a white T-shirt" }}
      >
        <GroundButton href={site.calendly}>Book a call</GroundButton>
        <SocialIcons />
      </PageHeader>

      <Section kicker="Story" title="The Roller Coaster of Life">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="prose-site">
            <p>
              In the summer of 2011 I had my A Level results, a place at a good university and a father in hospital after
              his first heart attack. An old school friend, home from the naval academy for a day, sat with me over bun
              kebabs and fries. &ldquo;You can always go abroad later,&rdquo; he said. &ldquo;You won&apos;t get another
              father or mother.&rdquo; I hardly slept that night. By morning the university offer was in a drawer, and in
              January 2012 I reported to the academy.
            </p>
            <p>
              The sea taught me what books alone could not. Coming alongside in Karachi once, the officer on the fo&apos;c&apos;sle stayed
              calm while ropes flew and the bridge shouted, because as a midshipman he had been made to pull every rope
              himself. Know the work with your own hands before you give orders about it. I have carried that into every
              server room, boardroom and classroom since.
            </p>
            <p>
              I stood night watches on the bridge and in the ops room, and one long summer took me to Petra, Algiers,
              Portsmouth, St Petersburg and Hamburg. I tried for special forces, as my father had done before me, until a
              fall from a wall more than twenty feet high hurt my back and ended the course. Back at sea I served as second
              in command of patrol ships, boarding merchant vessels and chasing smugglers, and learned from a frightened
              fisherman that the real criminal usually sits at home counting the cash.
            </p>
            <p>
              A master&apos;s in cyber security brought me to Rahim Ali. I could not afford his time, so I turned up at his
              house with my thesis ideas. He agreed to teach me, warning that one missed assignment would be my last. Linux
              came first, then networks, data centres, the cloud and AI. He became my mentor, my co-author and a true
              friend, and our first book, <em>Open for Business</em>, carries his belief that a company can run on open
              source.
            </p>
            <p>
              The years that followed tested me. I taught at universities, consulted for firms abroad and wrote at night.
              PhD panels kept telling me my profile was too diverse, and I kept thirty minutes a day for applications
              anyway. In July 2025 Granada said yes, and I moved there for a doctorate on{" "}
              <TextLink href={links.intelliwind}>IntelliWind EU</TextLink> at <TextLink href={links.ugr}>UGR</TextLink>.
            </p>
            <p>
              Rahim was already ill when he told me to go. We lost him in December 2025. His name is first on{" "}
              <em>Coder with Vibes</em>, and the Linux course on SageQuest is taught the way he taught me. Sage is the pen
              name. Becoming one is the quest, and SageQuest is where I share the ride.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/naval-dress.webp")}
            alt="Sage Khan in black naval dress uniform on the deck of a museum ship in Portsmouth, 2018"
            className="w-full self-start rounded-lg object-cover"
          />
        </div>
      </Section>

      <Section tint kicker="Record" title="Professional Domains">        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <Card key={a.title} className="flex flex-col">
              <h3 className="display text-2xl text-accent">{a.title}</h3>
              <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed text-muted">
                {a.points.map((pt) => (
                  <li key={pt} className="border-l-2 border-accent/40 pl-3">
                    {pt}
                  </li>
                ))}
              </ul>
              {a.link &&
                (a.link.url.startsWith("/") ? (
                  <Link href={a.link.url} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                    {a.link.label} <ArrowRight size={14} aria-hidden />
                  </Link>
                ) : (
                  <a
                    href={a.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                  >
                    {a.link.label} <ArrowRight size={14} aria-hidden />
                  </a>
                ))}
            </Card>
          ))}
        </div>
      </Section>

      <Section kicker="Beyond work" title="Off Duty">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ActionCard icon={BookOpen} title="Fiction" actions={[{ label: "Books", href: "/books/" }]}>
            The novel <em>Warrior | Philosopher</em> came out in 2025.
          </ActionCard>
          <ActionCard icon={Music} title="Music">
            A guitar and a piano to play, and music to produce now and then.
          </ActionCard>
          <ActionCard icon={Brain} title="Mind">
            For a few years I taught speed reading, memory techniques and meditation online.
          </ActionCard>
          <ActionCard icon={Waves} title="Rest">
            History and Stoic philosophy on the reading list, then swimming and chess.
          </ActionCard>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
