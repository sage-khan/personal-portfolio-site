import { Card, CtaBand, PageHeader, Section, TextLink } from "@/components/ui";
import { publications } from "@/data/work";
import { links, mailto } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Research",
  description:
    "Marie Skłodowska-Curie doctoral research on a secure IT framework for autonomous wind farms (IntelliWind EU, UGR), plus papers on speech recognition, IoT and AI.",
  path: "/research/",
  og: "research",
});

export default function Research() {
  return (
    <>
      <PageHeader
        kicker="Research"
        title="Secure AI for autonomous wind farms"
        intro={
          <p>
            A Marie Sk&#322;odowska-Curie doctoral project in the IntelliWind EU network, based at the Universidad de
            Granada. The thesis builds a secure IT framework for operating and maintaining wind farms with less human
            intervention, and it brings AI, decentralised knowledge graphs, blockchain and smart contracts together.
          </p>
        }
        image={{ src: "/images/research-thinking.webp", alt: "Sage Khan deep in thought, hand on his chin" }}
      />

      <Section kicker="Doctorate" title="Line of Research">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className="prose-site">
            <p>
              A wind farm produces a constant stream of sensor data, inspection reports and maintenance records. Decisions
              about when to repair a blade or stop a turbine rest on that data, so it has to be complete, traceable and hard
              to tamper with. The work joins three pieces. Knowledge graphs give the data a shared meaning across companies.
              A ledger records who changed what and when. AI models reason over the result and explain their suggestions.
            </p>
            <p>
              Supervision comes from Dr Manuel Chiach&iacute;o Ruano and Dr Juan Chiach&iacute;o Ruano at the IPM Lab of the
              Universidad de Granada. An industry secondment in 2026 with Quantia Ingenier&iacute;a y Consultor&iacute;a
              took the same ideas into a cognitive digital twin for wind-farm operations.
            </p>
            <p>
              The doctoral network is funded by the European Union under the{" "}
              <TextLink href={links.msca}>Marie Sk&#322;odowska-Curie Actions</TextLink>.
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
        <p className="max-w-3xl leading-relaxed">
          Part of the DataOps Initiative and the AI Special Interest Group at the Continuous Delivery Foundation, which sits
          under the Linux Foundation. The initiative maps the open-source tools for building and running data pipelines,
          sets the criteria for including a project, and runs webinars and workshops.{" "}
          <TextLink href={links.cdf}>DataOps Initiative</TextLink>
        </p>
      </Section>

      <Section kicker="Papers" title="Publication">
        <ul className="divide-y divide-panel-border border-y border-panel-border">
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
        <p className="mt-5 text-sm text-muted">
          Papers from the PhD are listed here once they are published.
        </p>
      </Section>

      <CtaBand
        title="Collaborate"
        text="Joint work on trustworthy data, knowledge graphs and AI for energy and industry is always welcome."
        primary={{ href: mailto("Research collaboration"), label: "Email" }}
      />
    </>
  );
}
