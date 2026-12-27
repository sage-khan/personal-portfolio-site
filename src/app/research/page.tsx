import { Card, CtaBand, PageHeader, Section, TextLink } from "@/components/ui";
import { publications } from "@/data/work";
import { links, mailto } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Research",
  description:
    "Marie Skłodowska-Curie doctoral research on a secure IT framework for autonomous wind farms (IntelliWind, Universidad de Granada), plus papers on speech recognition, IoT and AI.",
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
            I am a Marie Sk&#322;odowska-Curie doctoral researcher in the IntelliWind network, based at the Universidad de
            Granada. My thesis builds a secure IT framework for operating and maintaining wind farms with less human
            intervention, combining AI, decentralised knowledge graphs, blockchain and smart contracts.
          </p>
        }
        image={{ src: "/images/research-turbine.webp", alt: "Sage Khan at the foot of a wind turbine in Denmark" }}
      />

      <Section kicker="The PhD" title="What I work on">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className="prose-site">
            <p>
              A wind farm produces a constant stream of sensor data, inspection reports and maintenance records. Decisions
              about when to repair a blade or stop a turbine rest on that data, so it has to be complete, traceable and hard
              to tamper with. My work joins three pieces. Knowledge graphs give the data a shared meaning across companies.
              A ledger records who changed what and when. AI models reason over the result and explain their suggestions.
            </p>
            <p>
              I work under the supervision of Dr Manuel Chiach&iacute;o Ruano and Dr Juan Chiach&iacute;o Ruano at the IPM
              Lab of the Universidad de Granada. In 2026 I spent an industry secondment with Quantia Ingenier&iacute;a y
              Consultor&iacute;a, working on a cognitive digital twin for wind-farm operations.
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
                <TextLink href={links.intelliwind}>My IntelliWind profile</TextLink>
              </li>
              <li>
                <TextLink href={links.intelliwindLinkedin}>IntelliWind on LinkedIn</TextLink>
              </li>
              <li>
                <TextLink href={links.ugr}>My page at the Universidad de Granada</TextLink>
              </li>
              <li>
                <TextLink href={links.orcid}>ORCID 0009-0001-5084-6122</TextLink>
              </li>
              <li>
                <TextLink href={links.veritas}>Veritas AI DB (open specification)</TextLink>
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      <Section tint kicker="Community" title="CD Foundation DataOps Initiative">
        <p className="max-w-3xl leading-relaxed">
          I lead the DataOps Initiative at the Continuous Delivery Foundation, part of the Linux Foundation. We map the
          open-source tools for building and running data pipelines, set the criteria for including a project, and run
          webinars and workshops. <TextLink href={links.cdf}>See the initiative</TextLink>.
        </p>
      </Section>

      <Section kicker="Papers" title="Published work">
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
        title="Research collaboration"
        text="I am open to joint work on trustworthy data, knowledge graphs and AI for energy and industry."
        primary={{ href: mailto("Research collaboration"), label: "Write to me" }}
      />
    </>
  );
}
