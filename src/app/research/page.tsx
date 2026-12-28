import type { ReactNode } from "react";
import { BookOpen, Bot, Code2, Database, FileText, GraduationCap, PenLine, Workflow } from "lucide-react";
import { ActionCard, ButtonLink, Card, CtaBand, PageHeader, Section, Tag, TextLink } from "@/components/ui";
import { publications } from "@/data/work";
import { books } from "@/data/books";
import { links, mailto } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Research",
  description:
    "Research on secure, trustworthy, autonomous semantic and agentic systems: ontologies and knowledge graphs, agents that can be checked, provenance, agent security and DataOps, tested on wind energy.",
  path: "/research/",
  og: "research",
});

const lines = [
  {
    title: "Semantic Data",
    text: "Ontologies and knowledge graphs that give sensor data, inspection reports and maintenance records one shared meaning, and language models that help build them from documents.",
  },
  {
    title: "Transparent Agents",
    text: "Agents that reason over the graph and show the record behind each answer. Small local models where the data must stay on site.",
  },
  {
    title: "Provenance and Traceability",
    text: "Who changed what, and when. Ledgers and smart contracts where they earn their cost, and plain audit trails where they do not.",
  },
  {
    title: "Agentic AI Security",
    text: "Threat models for agents, their tools and their knowledge graphs. How these systems get attacked, and which controls hold.",
  },
  {
    title: "Industrial DataOps",
    text: "Data platforms that store each kind of data in the engine that suits it, and delivery pipelines for data and models.",
  },
  {
    title: "Wind Energy",
    text: "The test bed. Operation and maintenance of wind farms, where SCADA data and a wrong repair call both cost real money.",
  },
];

const secondments = [
  {
    kind: "Industry",
    hosts: [
      {
        name: "Quantia Ingenier\u00eda y Consultor\u00eda",
        meta: "Granada, Spain",
        text: "Project Cogtwins: a cognitive digital twin for wind-farm operation and maintenance, built on an ontology, a knowledge graph and local language models.",
      },
    ],
  },
  {
    kind: "Academia",
    hosts: [
      {
        name: "University of Ljubljana",
        meta: "Laboratory for Data Technologies, FRI \u00b7 Jan to Mar 2027",
        text: "A trust layer that decides where each data record is kept, and how a blockchain can keep up with real-time SCADA data.",
      },
      {
        name: "OST Eastern Switzerland University of Applied Sciences",
        meta: "Wind Energy group, Rapperswil \u00b7 Jul to Aug 2027",
        text: "Virtual knowledge graphs over open wind turbine SCADA data, built with language models and tested on the group's own use cases.",
      },
      {
        name: "ETH Zurich",
        meta: "Agentic Systems Lab \u00b7 Dec 2027 to Jan 2028",
        text: "Agents that plan, use tools and retrieve from the knowledge graph to run data operations on wind-farm data, and how to evaluate them.",
      },
    ],
  },
];

export default function Research() {
  return (
    <>
      <PageHeader
        kicker="Research"
        title="Secure, Trustworthy, Autonomous Semantic and Agentic Systems"
        intro={
          <p>
            AI agents are starting to run real infrastructure. My research asks how they can read, change and act on data
            in ways that people can trust, check and secure.
          </p>
        }
        image={{ src: "/images/research-thinking.webp", alt: "Sage Khan deep in thought, hand on his chin" }}
      />

      <Section kicker="Current work" title="Line of Research">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lines.map((l) => (
            <Card key={l.title}>
              <h2 className="text-lg font-bold">{l.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{l.text}</p>
            </Card>
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <ActionCard
            icon={GraduationCap}
            title="Doctorate"
            actions={[
              { label: "IntelliWind EU", href: links.intelliwind },
              { label: "UGR", href: links.ugr },
              { label: "ORCID", href: links.orcid },
            ]}
          >
            Funded by the <TextLink href={links.msca}>Marie Sk&#322;odowska-Curie Actions</TextLink>, under Dr Juan
            Chiach&iacute;o Ruano and Dr Manuel Chiach&iacute;o Ruano at the Universidad de Granada.
          </ActionCard>
          <ActionCard icon={Database} title="Engineering" actions={[{ label: "Veritas AI DB", href: links.veritas }]}>
            Much of the engineering lives in Veritas AI DB, the open data platform the research is built and tested on.
          </ActionCard>
        </div>
      </Section>

      <Section
        tint
        kicker="Community"
        title="CD Foundation"
        intro="Actively working with the DataOps Initiative and the AI Special Interest Group of the Continuous Delivery Foundation (Linux Foundation)."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <ActionCard icon={Workflow} title="DataOps Initiative" actions={[{ label: "Learn more", href: links.cdf }]}>
            Open guides for taking data and machine learning applications from development to production, and workshops such
            as DevOps for Data, on Spark and Kubernetes.
          </ActionCard>
          <ActionCard icon={Bot} title="AI SIG" actions={[{ label: "GitHub", href: "https://github.com/cdfoundation/AI" }]}>
            A vendor-neutral guide to bringing AI into CI/CD, covering data pipelines, model registries, inference, agent
            harnesses and the security controls around them.
          </ActionCard>
        </div>
      </Section>

      <Section kicker="Publications" title="Books and Papers">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Books</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {books.map((b) => (
            <PubCard
              key={b.id}
              status={b.status}
              meta={`${b.publisher}, ${b.date}`}
              title={b.title}
              subtitle={b.subtitle}
              byline={b.coAuthors && `With ${b.coAuthors.join(" and ")}`}
              text={b.blurb}
              links={b.url ? [{ label: b.status === "Published" ? "Get the book" : "Publisher page", url: b.url }] : []}
              posts={b.posts}
            />
          ))}
        </div>

        <h2 className="mt-12 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Papers</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {publications.map((p) => (
            <PubCard key={p.title} meta={`${p.venue}, ${p.date}`} title={p.title} text={p.note} links={p.links} posts={p.posts} />
          ))}
        </div>
      </Section>

      <Section tint kicker="Mobility" title="Secondments">
        <Card>
          <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
            {secondments.map((g) => (
              <div key={g.kind}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{g.kind}</p>
                <ul className="mt-4 space-y-5">
                  {g.hosts.map((h) => (
                    <li key={h.name}>
                      <h3 className="text-lg font-bold leading-snug">{h.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-accent">{h.meta}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      <CtaBand
        title="Collaborate"
        text="Joint work on trustworthy data, knowledge graphs and agentic AI for energy and industry is always welcome."
        primary={{ href: mailto("Research collaboration"), label: "Email" }}
      />
    </>
  );
}

type Item = { label: string; url: string };

/** One book or paper: tags, title, abstract, then its links (paper, code, publisher) and the posts written about it. */
function PubCard({ status, meta, title, subtitle, byline, text, links = [], posts = [] }: {
  status?: string; meta: string; title: string; subtitle?: string; byline?: ReactNode; text: string; links?: Item[]; posts?: Item[];
}) {
  const icon = (l: Item) => (/^code$/i.test(l.label) || /github\.com/.test(l.url) ? Code2 : /book|publisher/i.test(l.label) ? BookOpen : FileText);
  return (
    <Card className="flex h-full flex-col">
      {status && (
        <div className="mb-3">
          <Tag>{status}</Tag>
        </div>
      )}
      <p className="text-sm font-semibold text-accent">{meta}</p>
      <h3 className="mt-2 text-lg font-bold leading-snug">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      {byline && <p className="mt-1 text-sm text-muted">{byline}</p>}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{text}</p>
      {links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {links.map((l, i) => {
            const Icon = icon(l);
            return (
              <ButtonLink key={l.url} href={l.url} tone={i === 0 ? "primary" : "secondary"} className="px-4 py-2">
                <Icon size={16} aria-hidden />
                {l.label}
              </ButtonLink>
            );
          })}
        </div>
      )}
      {posts.length > 0 && (
        <div className="mt-5 border-t border-panel-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Posts</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {posts.map((x) => (
              <li key={x.url} className="flex gap-2">
                <PenLine size={14} className="mt-1 shrink-0 text-accent" aria-hidden />
                <TextLink href={x.url}>{x.label}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
