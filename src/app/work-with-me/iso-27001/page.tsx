import { ButtonLink, Card, CtaBand, Faq, GroundButton, PageHeader, Section } from "@/components/ui";
import PackageCard from "@/components/PackageCard";
import { IsoLadder } from "@/components/Diagrams";
import { pkg } from "@/data/packages";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "ISO 27001 gap assessment and readiness",
  description:
    "ISO 27001 for small and mid-size firms: a one-week gap assessment, then readiness for the certification audit with a risk register, Statement of Applicability, policies and an internal audit.",
  path: "/work-with-me/iso-27001/",
  og: "iso-27001",
});

export default function Iso27001() {
  return (
    <>
      <PageHeader
        kicker="ISO 27001"
        title="From gap assessment to certification audit"
        intro={
          <p>
            A security management system that your staff actually follow, and the evidence to show it. I am a certified
            ISO/IEC 27001 Lead Auditor, and I write the policies for how your firm works, not from a template pack.
          </p>
        }
      >
        <GroundButton href={site.calendly}>Book an intro call</GroundButton>
        <ButtonLink href="#packages" tone="ghost-light">
          See the packages
        </ButtonLink>
      </PageHeader>

      <Section kicker="The path" title="Four rungs">
        <IsoLadder />
      </Section>

      <Section tint id="packages" kicker="Packages" title="Start with the gap assessment">
        <div className="grid gap-6 md:grid-cols-2">
          <PackageCard p={pkg("iso-gap")} hideDetails />
          <PackageCard p={pkg("iso-readiness")} hideDetails />
        </div>
        <p className="mt-5 text-sm text-muted">
          The certification body&apos;s audit fee is separate and paid to them. Internal audits after certification are
          booked by the day. {site.priceNote}
        </p>
      </Section>

      <Section title="Good to know">
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <h3 className="font-bold">Suppliers and AI vendors</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Supplier risk is where many audits stumble. I co-wrote a book on third-party risk with AI (Routledge), and the
              supplier checks in your system will include the AI services your staff use.
            </p>
          </Card>
          <Card>
            <h3 className="font-bold">Open source and ISO</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              If you run on self-hosted tools, the controls for patching, backups and access live with you. Readiness work
              covers them, and it pairs well with the sovereign stack pilot.
            </p>
          </Card>
          <Card>
            <h3 className="font-bold">SOC 2 and NIST CSF</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Many US clients ask for SOC 2. Much of the ISO work maps across, and I can show where each control lands in
              NIST CSF as well.
            </p>
          </Card>
        </div>
      </Section>

      <Section tint title="Questions">
        <Faq
          items={[
            {
              q: "Can you certify us?",
              a: "No consultant can certify a client they prepared. An accredited certification body does that. I get you ready and help you answer their findings.",
            },
            {
              q: "How long does it take?",
              a: "For a firm of up to 25 people, three to six months of part-time work is typical before the certification audit, depending on how much already exists.",
            },
            {
              q: "Do you do internal audits only?",
              a: "Yes, by the day, for firms that already hold the certificate or run their own system.",
            },
          ]}
        />
      </Section>

      <CtaBand />
    </>
  );
}
