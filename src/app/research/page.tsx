import { Card, CtaBand, PageHeader, Section, TextLink } from "@/components/ui";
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
    title: "Meaning for machine data",
    text: "Ontologies and knowledge graphs that give sensor data, inspection reports and maintenance records one shared meaning, and language models that help build them from documents.",
  },
  {
    title: "Agents you can check",
    text: "Agents that reason over the graph and show the record behind each answer. Small local models where the data must stay on site.",
  },
  {
    title: "Trust and provenance",
    text: "Who changed what, and when. Ledgers and smart contracts where they earn their cost, and plain audit trails where they do not.",
  },
  {
    title: "Securing agentic systems",
    text: "Threat models for agents, their tools and their knowledge graphs. How these systems get attacked, and which controls hold.",
  },
  {
    title: "DataOps for industry",
    text: "Data platforms that store each kind of data in the engine that suits it, and delivery pipelines for data and models.",
  },
  {
    title: "Wind energy",
    text: "The test bed. Operation and maintenance of wind farms, where SCADA data and a wrong repair call both cost real money.",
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
        <div className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className="prose-site">
            <p>
              The doctorate is part of <TextLink href={links.intelliwind}>IntelliWind EU</TextLink>, funded by the{" "}
              <TextLink href={links.msca}>Marie Sk&#322;odowska-Curie Actions</TextLink>, at{" "}
              <TextLink href={links.ugr}>UGR</TextLink>{" "}under Dr Juan Chiach&iacute;o Ruano and Dr Manuel Chiach&iacute;o
              Ruano.
            </p>
            <p>
              It includes an industrial secondment at Quantia Ingenier&iacute;a y Consultor&iacute;a and academic
              secondments at the University of Ljubljana and ETH Zurich. Much of the engineering lives in{" "}
              <TextLink href={links.veritas}>Veritas AI DB</TextLink>.
            </p>
          </div>
          <Card>
            <h2 className="font-bold">Links</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <TextLink href={links.intelliwind}>IntelliWind EU</TextLink>
              </li>
              <li>
                <TextLink href={links.ugr}>UGR</TextLink>
              </li>
              <li>
                <TextLink href={links.orcid}>ORCID</TextLink>
              </li>
              <li>
                <TextLink href={links.veritas}>Veritas AI DB</TextLink>
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      <Section tint kicker="Community" title="CD Foundation">
        <div className="max-w-3xl space-y-4 leading-relaxed">
          <p>
            Actively working with the DataOps Initiative and the AI Special Interest Group of the Continuous Delivery
            Foundation (Linux Foundation).
          </p>
          <p>
            The <TextLink href={links.cdf}>DataOps Initiative</TextLink> writes open guides for taking data and machine
            learning applications from development to production, and runs workshops such as DevOps for Data, on Spark and
            Kubernetes. The <TextLink href="https://github.com/cdfoundation/AI">AI SIG</TextLink> is building a
            vendor-neutral guide to bringing AI into CI/CD, covering data pipelines, model registries, inference, agent
            harnesses and the security controls around them.
          </p>
        </div>
      </Section>

      <Section kicker="Publications" title="Books and Papers">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Books</h2>
        <ul className="mt-3 divide-y divide-panel-border border-y border-panel-border">
          {books.map((b) => (
            <li key={b.id} className="py-4">
              <p className="text-sm font-semibold text-accent">
                {b.publisher}, {b.date}
              </p>
              <p className="mt-1 font-bold">
                {b.url ? (
                  <a href={b.url} target="_blank" rel="noreferrer" className="hover:text-accent hover:underline">
                    {b.title}
                  </a>
                ) : (
                  b.title
                )}
              </p>
              {b.coAuthors && <p className="mt-1 text-sm text-muted">With {b.coAuthors.join(" and ")}</p>}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Papers</h2>
        <ul className="mt-3 divide-y divide-panel-border border-y border-panel-border">
          {publications.map((p) => (
            <li key={p.title} className="py-5">
              <p className="text-sm font-semibold text-accent">
                {p.venue}, {p.date}
              </p>
              <p className="mt-1 font-bold">{p.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.note}</p>
              <p className="mt-2 flex flex-wrap gap-4 text-sm font-semibold">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    {l.label}
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Collaborate"
        text="Joint work on trustworthy data, knowledge graphs and agentic AI for energy and industry is always welcome."
        primary={{ href: mailto("Research collaboration"), label: "Email" }}
      />
    </>
  );
}
