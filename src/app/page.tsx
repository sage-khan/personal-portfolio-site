import Link from "next/link";
import { ArrowRight, Server, ShieldCheck, GraduationCap } from "lucide-react";
import { ButtonLink, Card, CtaBand, GroundButton, RoleLine, Section, TextLink } from "@/components/ui";
import { SocialIcons } from "@/components/Social";
import Highlights from "@/components/Highlights";
import { FeaturedCards, PlatformCards } from "@/components/Showcase";
import { highlights } from "@/data/highlights";
import ArticleList from "@/components/ArticleList";
import { StackDiagram } from "@/components/Diagrams";
import { links, site } from "@/data/site";
import { pkg, formatPrice } from "@/data/packages";
import { pageMeta } from "@/lib/meta";
import { asset } from "@/lib/asset";

export const metadata = {
  ...pageMeta({
    title: "Secure, Trustworthy, Autonomous Agentic Systems and DataOps Infrastructure",
    description:
      "Local-first, privacy-first infrastructure and AI systems. Consulting, training, research, books and the SageQuest podcast by Sage Khan in Granada, Spain.",
    path: "/",
  }),
  title: { absolute: "Sage Khan | Secure, Trustworthy, Autonomous Agentic Systems and DataOps Infrastructure" },
};

const writingPlatforms = [
  { icon: "substack", name: "Substack", text: "The full pieces, with notes for subscribers.", href: links.substack },
  { icon: "linkedin", name: "LinkedIn", text: "The SageQuest newsletter.", href: links.linkedinNewsletter },
  { icon: "medium", name: "Medium", text: "Thoughts and research, open to every reader.", href: links.medium },
  { icon: "patreon", name: "Patreon", text: "Members' notes and early episodes.", href: site.patreon.url },
];

const sagequestPlatforms = [
  { icon: "youtube", name: "YouTube", text: "Full episodes and courses.", href: links.youtube },
  { icon: "linkedin", name: "LinkedIn", text: "The SageQuest page.", href: links.linkedinPage },
  { icon: "instagram", name: "Instagram", text: "Clips and short takes.", href: links.instagram },
  { icon: "tiktok", name: "TikTok", text: "Clips.", href: links.tiktok },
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
              Building Secure, Trustworthy, Autonomous Agentic Systems and DataOps Infrastructure
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Local-first, privacy-first infrastructure and AI that runs on hardware you own, with data that stays yours.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <GroundButton href={site.calendly}>Book a call</GroundButton>
              <SocialIcons />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/hero-halfsuit.webp")}
            alt="Sage Khan in a waistcoat and tie, looking at the camera"
            width={600}
            height={752}
            className="mx-auto w-64 self-end rounded-t-xl border-x-4 border-t-4 border-line/50 object-cover sm:w-80 md:w-full md:max-w-sm"
          />
        </div>
      </section>

      <Highlights items={highlights} />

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
          <ButtonLink href="/work-with-me/" tone="secondary">
            All services
          </ButtonLink>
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
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/research-desk.webp")}
            alt="Sage Khan at a desk with papers, pen to his chin, thinking"
            width={292}
            height={545}
            className="mx-auto w-full max-w-xs rounded-lg object-cover"
          />
          <div>
            <p className="leading-relaxed">
              AI agents now read company data, change it and act on it. My research asks how to make that safe and
              checkable. Ontologies and knowledge graphs give the data one shared meaning, agents reason over it, and every
              answer can be traced back to the record it came from.
            </p>
            <p className="mt-4 leading-relaxed">
              The test bed is wind energy, where a wrong maintenance call on a turbine is expensive. The work is part of{" "}
              <TextLink href={links.intelliwind}>IntelliWind EU</TextLink> at <TextLink href={links.ugr}>UGR</TextLink>, and
              the same questions come up in every company I work with.
            </p>
            <p className="mt-5">
              <ButtonLink href="/research/" tone="secondary">
                Research
              </ButtonLink>
            </p>
          </div>
        </div>
      </Section>

      <Section
        tint
        kicker="Writing"
        title="Newsletters"
        intro="Thoughts, insights and research on AI, security, open-source technology and the people who build them."
      >
        <PlatformCards items={writingPlatforms} />
        <h3 className="mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Latest</h3>
        <div className="mt-4">
          <ArticleList limit={3} compact source="Substack" />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={`${links.substack}/subscribe`}>Subscribe</ButtonLink>
          <ButtonLink href="/writing/" tone="secondary">
            All Writing
          </ButtonLink>
        </div>
      </Section>

      <Section kicker="SageQuest" title="The SageQuest Podcast">
        <div className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="leading-relaxed">
              Conversations on the physical, mental, spiritual and digital sides of life. Technology sits next to
              philosophy, psychology and science, with guests who build things and think hard about them.
            </p>
            <p className="mt-4 leading-relaxed">
              You come away with one idea you can use and a few questions worth keeping. The full courses are free on the
              channel too.
            </p>
            <p className="mt-5">
              <ButtonLink href="/podcast/" tone="secondary">
                Podcast
              </ButtonLink>
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/sagequest-podcast-thinking.webp")}
            alt="The SageQuest Podcast with Sage Khan, hand on chin, deep in thought"
            width={900}
            height={900}
            className="mx-auto w-full max-w-sm rounded-lg object-cover shadow-md"
          />
        </div>
        <div className="mt-8">
          <PlatformCards items={sagequestPlatforms} />
        </div>
      </Section>

      <Section tint kicker="Media" title="Featured On">
        <FeaturedCards />
        <p className="mt-6 text-sm">
          <ButtonLink href="/speaking/" tone="secondary">
            Speaking
          </ButtonLink>
        </p>
      </Section>

      <CtaBand />
    </>
  );
}
