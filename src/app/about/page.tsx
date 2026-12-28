import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CtaBand, GroundButton, PageHeader, RoleLine, Section, TextLink } from "@/components/ui";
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
              Polyglot and polymath, with a professional life that has rarely stayed in one lane. My career ran from naval
              operations to communication security, then infrastructure and cyber security, and then AI.
            </p>
            <p className="mt-4">
              Today I work where agentic AI, the semantic web, blockchain and cyber security meet. Through the SageQuest
              podcast I also dabble in education and philosophy.
            </p>
            <p className="mt-4 text-sm text-white/70">{site.headline}</p>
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
              In 2011 I finished my A Levels with a university offer in hand and a family that needed me close. A friend
              from the naval academy put it simply. I could go abroad at any point in life, he said, but I would never get
              another father or mother. I chose the Navy and reported in January 2012.
            </p>
            <p>
              The Navy taught me that grades are the smallest part of a person. I stood bridge watches through the night,
              sailed to Aqaba, Algiers, Portsmouth, St Petersburg and Hamburg, and later served as second in command of a
              maritime security unit. A fall from a wall on a special forces course left me with a back injury and a lesson
              in starting again.
            </p>
            <p>
              Communications security pulled me toward cyber security, and a master&apos;s at NUST-PNEC followed. There I
              met Rahim Ali, who became my mentor, my co-author and a true friend. He put me through Linux, networks, data
              centres and the cloud, then AI. My thesis taught a machine to transcribe noisy Urdu phone calls.
            </p>
            <p>
              The next stretch was hard. I taught part-time, consulted for small firms abroad and wrote books at night. PhD
              applications came back with &ldquo;your profile is too diverse&rdquo;, so I kept thirty minutes a day for
              applications, every single day.
            </p>
            <p>
              It paid off. In July 2025 I moved to Granada for a doctorate on{" "}
              <TextLink href={links.intelliwind}>IntelliWind EU</TextLink> at <TextLink href={links.ugr}>UGR</TextLink>.
              Rahim, already ill, told me to go. We lost him in December 2025, and the free Linux course on the channel
              carries his name.
            </p>
            <p>
              A year after learning to introduce myself in Spanish, I presented my thesis plan to the doctoral committee in
              Spanish. I build open-source tools, teach whenever I can, and SageQuest is the next ride. Call it my quest to
              become a sage, if I can manage it in this lifetime.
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
        <div className="max-w-3xl leading-relaxed">
          <p>
            Off the clock there is fiction to write, a guitar and a piano to play, and music to produce now and then. The
            novel <em>Warrior | Philosopher</em>{" "}came out in 2025. For a few years I also taught speed reading, memory
            techniques and meditation online. History and Stoic philosophy fill the reading list, and swimming and chess
            fill whatever time is left.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
