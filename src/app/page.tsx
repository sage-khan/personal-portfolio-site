import Link from "next/link";
import { ArrowRight, Server, ShieldCheck, GraduationCap } from "lucide-react";
import { ButtonLink, Card, CtaBand, GroundButton, RoleLine, Section, TextLink } from "@/components/ui";
import { PlatformButton, SocialIcons } from "@/components/Social";
import ArticleList from "@/components/ArticleList";
import { StackDiagram } from "@/components/Diagrams";
import { links, site } from "@/data/site";
import { featuredOutlets } from "@/data/media";
import { pkg, formatPrice } from "@/data/packages";
import { pageMeta } from "@/lib/meta";
import { asset } from "@/lib/asset";

export const metadata = {
  ...pageMeta({
    title: "AI & CyS Professional, MSCA PhD Researcher, Author",
    description:
      "AI and security you can audit, on infrastructure you own. Consulting, corporate training, research, books and the SageQuest podcast by Sage Khan in Granada, Spain.",
    path: "/",
  }),
  title: { absolute: "Sage Khan | AI & CyS Professional, MSCA PhD Researcher, Author" },
};

const proof = [
  { value: "2", label: "books published, three more on the way with Taylor & Francis, Routledge and Business Expert Press" },
  { value: "1", label: "video course live with EC-Council Learning, three more in production" },
  { value: "50+", label: "published essays on AI, security and open source" },
  { value: "2", label: "open-source packages on PyPI, plus FaroCast and Veritas AI DB" },
];

const offers = [
  {
    icon: Server,
    title: "Your own stack",
    text: "Move the company onto open-source tools you control, with private AI that never leaves your servers. Fewer licences, clearer GDPR and NIS2 answers.",
    href: "/work-with-me/sovereign-stack/",
    cta: "Sovereign stack",
  },
  {
    icon: ShieldCheck,
    title: "AI security and governance",
    text: "Threat models for agents and chatbots, ISO 27001 readiness, and an honest check of where you stand under the EU AI Act.",
    href: "/work-with-me/ai-security-review/",
    cta: "Reviews",
  },
  {
    icon: GraduationCap,
    title: "Training",
    text: "Corporate courses with real labs: AI for project managers, incident response and forensics, private AI, ISO 27001 in practice.",
    href: "/training/",
    cta: "Catalogue",
  },
];

export default function Home() {
  const lead = pkg("sovereign-assessment");
  return (
    <>
      <section className="ground ground-grain overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-5 pt-14 md:grid-cols-[1.35fr_1fr] md:pt-20">
          <div className="pb-14 md:pb-20">
            <RoleLine />
            <h1 className="display mt-4 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              AI and security you can audit, on infrastructure you own.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Private AI, open-source infrastructure and security reviews for companies that want to own their stack. Behind
              that work sit years in the Navy, a Marie Sk&#322;odowska-Curie PhD on{" "}
              <a className="text-line underline-offset-4 hover:underline" href={links.intelliwind} target="_blank" rel="noreferrer">
                IntelliWind EU
              </a>{" "}
              at{" "}
              <a className="text-line underline-offset-4 hover:underline" href={links.ugr} target="_blank" rel="noreferrer">
                UGR
              </a>
              , <em>Open for Business</em>{" "}(Taylor &amp; Francis) and the SageQuest podcast.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <GroundButton href={site.calendly}>Book a call</GroundButton>
              <SocialIcons />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/hero-portrait.webp")}
            alt="Sage Khan in a dark suit, looking at the camera"
            width={853}
            height={1100}
            className="mx-auto w-64 self-end rounded-t-xl border-x-4 border-t-4 border-line/50 object-cover sm:w-80 md:w-full md:max-w-sm"
          />
        </div>
      </section>

      <section className="border-b border-panel-border bg-panel">
        <dl className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.label}>
              <dt className="display text-4xl text-accent">{p.value}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{p.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section kicker="Work with me" title="Services" intro="Most clients start with a short call or a fixed-price assessment. Bigger work follows only if the first step proves useful.">
        <div className="grid gap-6 md:grid-cols-3">
          {offers.map((o) => (
            <Card key={o.title} className="flex flex-col">
              <o.icon className="text-accent" size={28} aria-hidden />
              <h3 className="mt-4 text-lg font-bold">{o.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{o.text}</p>
              <Link href={o.href} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                {o.cta} <ArrowRight size={14} aria-hidden />
              </Link>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm">
          <TextLink href="/work-with-me/">All packages</TextLink>
          <span className="text-muted">, from expert calls and writing to talks and a fractional architect role.</span>
        </p>
      </Section>

      <Section tint kicker="First step" title={lead.title}>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="leading-relaxed">
              Two to three weeks. I look at every tool you pay for, where your data sits and who can reach it. You get a
              map of open-source replacements, a five-year cost comparison, the risks of moving, and a 90-day plan. Then I
              walk your management team through it in a two-hour workshop.
            </p>
            <p className="mt-4 leading-relaxed">
              Some tools are worth what you pay. The assessment says which ones, with numbers, so you do not move for the
              sake of moving.
            </p>
            <p className="mt-4 text-sm font-semibold">
              {site.showPrices && lead.from ? `${formatPrice(lead.from)}, excl. VAT.` : "Fixed price, agreed before we start."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/work-with-me/sovereign-stack/">Details</ButtonLink>
              <ButtonLink href={site.calendly} tone="secondary">
                Book a call
              </ButtonLink>
            </div>
          </div>
          <StackDiagram />
        </div>
      </Section>

      <Section kicker="Research" title="Line of Research">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.2fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/looking-up.webp")}
            alt="Sage Khan in a long black coat, looking up"
            width={1400}
            height={868}
            className="w-full rounded-lg object-cover"
          />
          <div>
            <p className="leading-relaxed">
              The doctorate builds a secure IT framework for running autonomous wind farms. AI, decentralised knowledge graphs,
              blockchain and smart contracts work together so that operators can trust the data behind each maintenance
              decision. The project sits in the Marie Sk&#322;odowska-Curie network{" "}
              <TextLink href={links.intelliwind}>IntelliWind EU</TextLink>, at <TextLink href={links.ugr}>UGR</TextLink>.
            </p>
            <p className="mt-4 leading-relaxed">
              The same questions come up in every company I work with. Where did this data come from, who changed it, and can
              we prove it? Research and client work feed each other.
            </p>
            <p className="mt-5">
              <TextLink href="/research/">Research</TextLink>
            </p>
          </div>
        </div>
      </Section>

      <Section tint kicker="Writing" title="Essays" intro="The full version goes out on Substack first. Medium gets a shorter cut.">
        <ArticleList limit={3} compact source="Substack" />
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={`${links.substack}/subscribe`}>Subscribe</ButtonLink>
          <ButtonLink href="/writing/" tone="secondary">
            Archive
          </ButtonLink>
        </div>
      </Section>

      <Section kicker="SageQuest" title="Exploring and understanding the digital and physical world">
        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="leading-relaxed">
              SageQuest is the podcast, the YouTube channel and the newsletter in one. Technology sits next to philosophy,
              psychology and science, in long conversations, solo explainers and free courses. Clips follow on Instagram,
              TikTok and Facebook.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PlatformButton icon="youtube" href={links.youtube} tone="default">
                Watch
              </PlatformButton>
              <PlatformButton icon="substack" href={`${links.substack}/subscribe`} tone="default">
                Read
              </PlatformButton>
              <ButtonLink href="/podcast/" tone="secondary">
                Podcast
              </ButtonLink>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/speaking-podium.webp")}
            alt="Sage Khan speaking at a podium"
            width={1400}
            height={891}
            className="w-full rounded-lg object-cover"
          />
        </div>
      </Section>

      <section className="border-y border-panel-border bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Featured on</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
            {featuredOutlets.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <TextLink href="/speaking/">Speaking</TextLink>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
