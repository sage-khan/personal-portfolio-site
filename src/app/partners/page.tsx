import { Card, CtaBand, GroundButton, PageHeader, Section, TextLink, ButtonLink } from "@/components/ui";
import { mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "For integrators and hosting partners",
  description:
    "For Nextcloud partners, hardware integrators, hosting firms and MSPs who need the private AI, security and compliance layer for a deal, delivered under their contract.",
  path: "/partners/",
  og: "partners",
});

const modules = [
  {
    title: "Private AI module",
    text: "A local language model and document search with cited answers, sized for the hardware you sell, with access control per team and a scored evaluation set.",
  },
  {
    title: "Security hardening and monitoring",
    text: "CIS-benchmark hardening, Wazuh monitoring, backups with tested restores, and a runbook your support team can use.",
  },
  {
    title: "Compliance documents",
    text: "The GDPR, NIS2 and EU AI Act paperwork your client will be asked for, written for the system you deliver. ENS and RGPD wording for Spanish public buyers.",
  },
  {
    title: "ISO 27001 readiness",
    text: "For clients who need certification on top of the new platform.",
  },
  {
    title: "Training",
    text: "Admin training for the client's IT team and short sessions for end users and managers, in English or Spanish.",
  },
];

export default function Partners() {
  return (
    <>
      <PageHeader
        kicker="Partners"
        title="The private AI and security layer for your deal"
        intro={
          <p>
            You sell the servers, the hosting or the collaboration platform. Your client also asks about AI, security and
            compliance. I deliver that part under your contract, at a fixed price per module, and you keep the client.
          </p>
        }
      >
        <GroundButton href={mailto("Partner enquiry")}>Partner enquiry</GroundButton>
        <ButtonLink href={site.calendly} tone="ghost-light">
          Book a call
        </ButtonLink>
      </PageHeader>

      <Section kicker="What I add" title="Modules">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <Card key={m.title}>
              <h2 className="font-bold">{m.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint kicker="How it works" title="Simple terms">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed">
          <li>You own the client relationship. I work as your subcontractor, under your name or mine as you prefer.</li>
          <li>Each module has a written scope and a fixed price, so you can put it in your own quote.</li>
          <li>I do not resell hardware or licences, so I never compete with you for that margin.</li>
          <li>Work is remote by default, with on-site days in Spain where the project needs them.</li>
        </ul>
        <p className="mt-6 text-sm">
          The method behind the modules is on the <TextLink href="/work-with-me/sovereign-stack/">sovereign stack page</TextLink>.
        </p>
      </Section>

      <CtaBand
        title="Have a deal on the table?"
        text="Send me the client's size, sector and what they asked for. I will tell you within a few days which modules fit and what they cost."
        primary={{ href: mailto("Partner enquiry"), label: "Partner enquiry" }}
      />
    </>
  );
}
