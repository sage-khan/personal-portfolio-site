import { FileText, MapPin, Scale, Users } from "lucide-react";
import { ActionCard, Card, CtaBand, GroundButton, PageHeader, Section, ButtonLink } from "@/components/ui";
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
        title="The Private AI and Security Layer for Your Deal"
        intro={
          <p>
            You sell the servers, the hosting or the collaboration platform. Your client also asks about AI, security and
            compliance. I deliver that part under your contract, at a fixed price per module, and you keep the client.
          </p>
        }
      >
        <GroundButton href={mailto("Partner enquiry")}>Enquire</GroundButton>
        <ButtonLink href={site.calendly} tone="ghost-light">
          Book a call
        </ButtonLink>
      </PageHeader>

      <Section kicker="Add-ons" title="Modules">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <Card key={m.title}>
              <h2 className="font-bold">{m.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint kicker="Deal" title="Terms">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ActionCard icon={Users} title="Your client">
            You own the relationship. I work as your subcontractor, under your name or mine as you prefer.
          </ActionCard>
          <ActionCard icon={FileText} title="Fixed price">
            Each module has a written scope and a fixed price, so you can put it in your own quote.
          </ActionCard>
          <ActionCard icon={Scale} title="Your margin">
            I do not resell hardware or licences, so I never compete with you for it.
          </ActionCard>
          <ActionCard icon={MapPin} title="Remote first">
            On-site days in Spain where the project needs them.
          </ActionCard>
        </div>
        <p className="mt-8">
          <ButtonLink href="/work-with-me/sovereign-stack/" tone="secondary">
            See the method
          </ButtonLink>
        </p>
      </Section>

      <CtaBand
        title="Have a Deal on the Table?"
        text="Send me the client's size, sector and what they asked for. I will tell you within a few days which modules fit and what they cost."
        primary={{ href: mailto("Partner enquiry"), label: "Enquire" }}
      />
    </>
  );
}
