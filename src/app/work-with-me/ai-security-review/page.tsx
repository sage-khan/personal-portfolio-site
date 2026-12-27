import { ButtonLink, Card, CtaBand, Faq, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import PackageCard from "@/components/PackageCard";
import { ReviewDiagram } from "@/components/Diagrams";
import { pkg } from "@/data/packages";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "AI agent and LLM security review",
  description:
    "A design-level security review of AI agents, chatbots and retrieval systems: data-flow map, STRIDE threat model, prompt injection and leakage checks, control map and a ranked fix list.",
  path: "/work-with-me/ai-security-review/",
  og: "ai-security-review",
});

const findings = [
  "Instructions hidden in a web page or a PDF that make the agent do something its user never asked for",
  "Tools with more power than the task needs, such as an agent that can delete when it only needs to read",
  "API keys and customer data showing up in prompts, logs or model output",
  "No record of which agent did what, on whose behalf, with what result",
  "Search indexes that ignore the permissions of the files they were built from",
];

export default function AiSecurityReview() {
  return (
    <>
      <PageHeader
        kicker="AI security review"
        title="Threat-model your agents before someone else does"
        intro={
          <p>
            Agents and chatbots now read your email, search your files and call your systems. I review how they are built,
            find the ways they can be turned against you, and give your engineers a ranked list of fixes. This is a design
            review with targeted tests, not a red-team exercise.
          </p>
        }
      >
        <GroundButton href={site.calendly}>Book an intro call</GroundButton>
        <ButtonLink href="#package" tone="ghost-light">
          What is included
        </ButtonLink>
      </PageHeader>

      <Section kicker="Method" title="Five steps">
        <ReviewDiagram />
      </Section>

      <Section tint kicker="What it usually finds" title="Problems I look for first">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <ul className="space-y-3">
            {findings.map((f) => (
              <li key={f} className="rounded-lg border border-panel-border bg-panel p-4 text-sm leading-relaxed">
                {f}
              </li>
            ))}
          </ul>
          <Card>
            <h3 className="font-bold">Where this comes from</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              I wrote <TextLink href={links.codered}>AI Algorithmic Auditing in Action</TextLink> for EC-Council Learning,
              and I write about attacks on retrieval systems and agents. I also build agent systems myself, for my research
              and for clients, so I know where the shortcuts get taken.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Controls are mapped to the frameworks your auditors already use: ISO 27001, NIST CSF and the NIST AI Risk
              Management Framework.
            </p>
          </Card>
        </div>
      </Section>

      <Section id="package" kicker="Package" title="The review">
        <div className="grid gap-6 md:grid-cols-2">
          <PackageCard p={pkg("ai-security-review")} hideDetails />
          <PackageCard p={pkg("ai-governance")} />
        </div>
      </Section>

      <Section tint title="Questions">
        <Faq
          items={[
            {
              q: "Do you need access to production?",
              a: "No. I work from architecture documents, code and a staging copy. Tests that send real attacks run only where you allow them.",
            },
            {
              q: "Which systems do you review?",
              a: "Agents built on any of the common frameworks, chatbots over your documents, internal copilots and model APIs wired into business systems. Hosted or self-hosted models both work.",
            },
            {
              q: "What do we get at the end?",
              a: "A data-flow diagram, the threat model, test notes, a control map and a fix list ranked by risk and effort. A short call walks your team through it.",
            },
          ]}
        />
      </Section>

      <CtaBand />
    </>
  );
}
