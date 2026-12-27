import { ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import { languages, timeline } from "@/data/work";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { asset } from "@/lib/asset";

export const metadata = pageMeta({
  title: "About",
  description:
    "Sage Khan (Muhammad Danyal Khan): AI and Cybersecurity Engineer, MSCA PhD researcher at the Universidad de Granada on IntelliWind, author and trainer. Former naval officer.",
  path: "/about/",
  og: "about",
});

export default function About() {
  return (
    <>
      <PageHeader
        kicker="About"
        title="Engineer, researcher, author and trainer"
        intro={
          <p>
            I am Muhammad Danyal Khan. Most people call me Sage, or Dan. I build and check AI and security systems, and I
            teach people to do the same.
          </p>
        }
        image={{ src: "/images/headshot.webp", alt: "Portrait of Sage Khan smiling" }}
      >
        <GroundButton href={site.calendly}>Book a call</GroundButton>
        <ButtonLink href={links.linkedin} tone="ghost-light">
          Full CV on LinkedIn
        </ButtonLink>
      </PageHeader>

      <Section>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="prose-site">
            <p>
              I started in uniform. For more than a decade I served in the Navy, in the cyber and maritime domain. I stood
              watches at sea, built incident response teams, and later taught young officers how attacks work and how to
              investigate them.
            </p>
            <p>
              Alongside the service I studied. A bachelor&apos;s in information systems, then a master&apos;s in cyber
              security at NUST, which I finished with a 4.0 and a gold medal. My thesis taught a machine to transcribe noisy
              Urdu phone calls. I qualified as an ISO/IEC 27001 Lead Auditor and taught at two universities in Karachi.
            </p>
            <p>
              Then came the private sector. I set up open-source infrastructure and a private AI model for a business
              outsourcing firm, built image and voice pipelines for a US AI start-up, and designed AI agents for a
              construction group in the UAE. My mentor Rahim Ali and I wrote <em>Open for Business</em>{" "}for Taylor &amp;
              Francis. He has since passed away, and I carry his work forward where I can.
            </p>
            <p>
              In 2025 I moved to Granada for a Marie Sk&#322;odowska-Curie PhD on{" "}
              <TextLink href={links.intelliwind}>IntelliWind</TextLink> at the{" "}
              <TextLink href={links.ugr}>Universidad de Granada</TextLink>. I research how to make the data behind
              autonomous wind farms trustworthy. I also lead the DataOps Initiative at the CD Foundation and write courses
              for EC-Council Learning.
            </p>
            <p>
              What ties it together is a simple belief. A company should own its tools and its data, and it should be able
              to check what its AI does. That is what I build for clients, what I teach, and what I write about.
            </p>
          </div>
          <div className="space-y-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/portrait-bw.webp")}
              alt="Black and white portrait of Sage Khan"
              width={832}
              height={1000}
              className="w-full rounded-lg object-cover"
            />
            <Card>
              <h2 className="font-bold">Languages</h2>
              <ul className="mt-3 space-y-1 text-sm text-muted">
                {languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      <Section tint kicker="Timeline" title="How I got here">
        <ol className="relative space-y-8 border-l-2 border-accent/40 pl-6">
          {timeline.map((t) => (
            <li key={t.title} className="relative">
              <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-background bg-accent" aria-hidden />
              <p className="text-sm font-semibold text-accent">{t.when}</p>
              <p className="mt-1 text-lg font-bold">{t.title}</p>
              <p className="mt-1 max-w-3xl leading-relaxed text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section kicker="Beyond work" title="The rest of me">
        <div className="max-w-3xl leading-relaxed">
          <p>
            I write fiction, play guitar and piano, and produce music now and then. My novel{" "}
            <em>Warrior | Philosopher</em>{" "}came out in 2025. For a few years I also taught speed reading, memory techniques
            and meditation online. I read history and Stoic philosophy, and I swim and play chess when I get the time.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
