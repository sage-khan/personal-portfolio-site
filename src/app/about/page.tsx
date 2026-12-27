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
    "Sage Khan (Muhammad Danyal Khan): AI and cybersecurity professional, Marie Skłodowska-Curie PhD researcher on IntelliWind EU at UGR, published author, rhetorician and host of the SageQuest podcast.",
  path: "/about/",
  og: "about",
});

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About"
        title="Sage Khan"
        intro={
          <>
            <RoleLine className="mb-5" />
            <p>
              Muhammad Danyal Khan on paper. Sage to most people, Dan to friends. A sailor who became a security engineer,
              then a researcher, an author and, most recently, a podcaster.
            </p>
          </>
        }
        image={{ src: "/images/headshot-white.webp", alt: "Portrait of Sage Khan in a white T-shirt" }}
      >
        <GroundButton href={site.calendly}>Book a call</GroundButton>
        <SocialIcons />
      </PageHeader>

      <Section kicker="Story" title="From the Bridge to the Lab">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="prose-site">
            <p>
              Thirteen years of my life went to the Navy. Those years taught me the basics of seafaring and the ways of the
              maritime domain, and with them came operations, warfare, supply chain, communication and the infrastructure
              that keeps a ship alive at sea.
            </p>
            <p>
              Communications security came next, and it pulled me into cybersecurity proper. Incident response, digital
              forensics and security governance became the daily work, and ISO 27001 audit followed later. A master&apos;s
              in cyber security at NUST is where AI entered the picture. The thesis taught a machine to transcribe noisy
              Urdu phone calls, and my mentor Rahim Ali opened the door to Linux and open source along the way.
            </p>
            <p>
              Teaching ran alongside the industry work. Students at Iqra University and Bahria University in Karachi learned
              generative AI, incident response and forensics, while companies got open-source infrastructure and private AI
              that kept their data at home.
            </p>
            <p>
              The books started with Rahim. We wrote <em>Open for Business</em>{" "}for Taylor &amp; Francis while he worked
              between surgery and chemotherapy sessions, and we lost him in December 2025. Three more books are on the way,
              and the same habit of explaining things properly turned into courses for EC-Council Learning and corporate
              training.
            </p>
            <p>
              Granada has been home since 2025. The Marie Sk&#322;odowska-Curie PhD on{" "}
              <TextLink href={links.intelliwind}>IntelliWind EU</TextLink> at <TextLink href={links.ugr}>UGR</TextLink>{" "}
              asks how the data behind autonomous wind farms can be trusted enough to act on. Outside the thesis, I am part
              of the CD Foundation&apos;s DataOps Initiative and its AI SIG.
            </p>
            <p>
              SageQuest is where all of it meets the public. The podcast, the YouTube channel and the newsletter explore the
              digital and the physical world, from AI and security to philosophy and psychology. The free Linux course in
              Rahim&apos;s name lives there too.
            </p>
          </div>
          <div className="space-y-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/portrait-bw.webp")}
              alt="Black and white portrait of Sage Khan in a dark coat"
              width={832}
              height={1000}
              className="w-full rounded-lg object-cover"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/naval-dress.webp")}
              alt="Sage Khan in black naval dress uniform on the deck of a museum ship in Portsmouth, 2018"
              className="w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </Section>

      <Section tint kicker="Record" title="Achievements">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
