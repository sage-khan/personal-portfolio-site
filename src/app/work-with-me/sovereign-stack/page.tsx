import { ButtonLink, Card, CtaBand, Faq, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import PackageCard from "@/components/PackageCard";
import { EngagementPath, StackDiagram } from "@/components/Diagrams";
import { pkg } from "@/data/packages";
import { books } from "@/data/books";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Sovereign stack: open-source company infrastructure and private AI",
  description:
    "Local-first, privacy-first company infrastructure on open source, with private AI on your own servers. Assessment, pilot, rollout and support, based on the book Open for Business.",
  path: "/work-with-me/sovereign-stack/",
  og: "sovereign-stack",
});

const reasons = [
  {
    title: "Licences change under you",
    text: "Vendors reprice at renewal, retire plans and change terms. When your files, chat and identity all sit with one vendor, you take what you are offered.",
  },
  {
    title: "You cannot inspect what you rent",
    text: "If a regulator, a client or your own board asks where the data lives and who can reach it, you should be able to answer from your own records.",
  },
  {
    title: "AI makes it sharper",
    text: "Staff already paste contracts and customer data into public chatbots. A private model on your own servers gives them a safe place to do it.",
  },
];

export default function SovereignStack() {
  const book = books.find((b) => b.id === "open-for-business");
  return (
    <>
      <PageHeader
        kicker="Sovereign stack"
        title="Run the company on open source. Keep data and AI on your own ground."
        intro={
          <p>
            I move companies onto open-source tools they host and control: identity, files, office, chat, passwords, ERP,
            security monitoring and backups, with a private AI model that answers from their own documents. It starts with
            a fixed-price assessment, so you see the costs and risks before you commit to anything.
          </p>
        }
      >
        <GroundButton href={site.calendly}>Book an intro call</GroundButton>
        <ButtonLink href="#packages" tone="ghost-light">
          See the packages
        </ButtonLink>
      </PageHeader>

      <Section kicker="Why companies ask for this" title="Three problems this solves">
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map((r) => (
            <Card key={r.title}>
              <h3 className="font-bold">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed">
          This is not a crusade against every paid service. Some tools are worth their price and stay. The point is to make
          that choice yourself, with the numbers in front of you, instead of drifting into it.
        </p>
      </Section>

      <Section tint kicker="What you end up with" title="The stack">
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <StackDiagram />
          <div className="prose-site">
            <p>
              Everything runs on your servers or on a host inside the EU that you pick. Staff sign in once. Files, office
              documents, chat and passwords sit in tools whose code anyone can read and whose data format you can take
              elsewhere.
            </p>
            <p>
              The private AI module runs a language model on your own hardware. It searches your documents, cites the page
              it used, and respects the same team permissions as the file server. Nothing goes to a public AI service.
            </p>
            <p>
              Security monitoring, hardened servers and backups with tested restores are part of the base, not extras. An
              admin runbook and two days of training mean your team can run it after I leave.
            </p>
          </div>
        </div>
      </Section>

      <Section kicker="How it runs" title="Four steps, each one optional after the first">
        <EngagementPath />
      </Section>

      <Section tint id="packages" kicker="Packages" title="Start small, then decide">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {["sovereign-assessment", "sovereign-pilot", "private-ai", "support-retainer"].map((id) => (
            <PackageCard key={id} p={pkg(id)} hideDetails />
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">
          Software subscriptions, hardware and hosting are bought by you, straight from the vendor. {site.priceNote}
        </p>
      </Section>

      <Section kicker="Where the method comes from" title="A book first, then real deployments">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="prose-site">
            <p>
              <em>{book?.title}</em>, which I wrote with my late mentor Rahim Ali for Taylor &amp; Francis, is about how a
              company can run on open source and where corporate control of open projects has gone wrong. The assessment
              follows its logic: licences, lock-in, total cost and governance before tools.
            </p>
            <p>
              I have done this work for real. For a business-process outsourcing firm in Pakistan I set up a security
              operations centre on Wazuh, an offline language model with document search on Ollama, ERPNext for HR and
              training, password management and remote device management, all on their own machines. For a construction
              group in the UAE I designed a set of AI agents, deployed self-hosted password management and attendance
              tools, and trained their engineers to build agents themselves.
            </p>
            <p>
              My own tools run the same way. <TextLink href={links.veritas}>Veritas AI DB</TextLink> keeps industrial data
              and its history on infrastructure you own, and <TextLink href={links.farocast}>FaroCast</TextLink>, the publishing
              desk I built, runs on my own machine.
            </p>
          </div>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">The book</p>
            <h3 className="mt-2 text-xl font-bold">{book?.title}</h3>
            <p className="mt-1 text-sm text-muted">{book?.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed">{book?.blurb}</p>
            {book?.url && (
              <p className="mt-5">
                <TextLink href={book.url}>See it at Taylor &amp; Francis</TextLink>
              </p>
            )}
            <p className="mt-5 text-sm">
              <TextLink href="/thesis/">Read the thesis behind it</TextLink>
            </p>
          </Card>
        </div>
      </Section>

      <Section tint title="Questions">
        <Faq
          items={[
            {
              q: "Does this help with GDPR?",
              a: "It makes your answers simpler. When data stays on servers you control, in the EU, you can show where it is, who can reach it and how long you keep it. The assessment maps the transfers you make today.",
            },
            {
              q: "What about NIS2 and the EU AI Act?",
              a: "NIS2 asks many firms to manage supply-chain and incident risk, and the AI Act sets duties by the risk of each AI use. A stack you control, with logs and a written inventory, gives you the evidence both ask for. The AI governance check covers the AI Act in detail.",
            },
            {
              q: "Is open source secure enough for a company?",
              a: "It can be, when it is patched, monitored and configured with care. That is why hardening, monitoring and restore tests are in every pilot. Being able to read the code is a help, not a guarantee.",
            },
            {
              q: "Who supports it after you leave?",
              a: "Your own admins, trained during the pilot and working from a written runbook. If you want a safety net, the support package covers patches, restore tests and a monthly report.",
            },
            {
              q: "Do we have to move everything at once?",
              a: "No. The pilot moves one department or up to 50 users first. The rest follows only if the pilot works.",
            },
            {
              q: "Do you work with integrators and hosting firms?",
              a: (
                <>
                  Yes. If you sell hardware or hosting and need the AI, security and compliance layer, see the{" "}
                  <TextLink href="/partners/">partner page</TextLink>.
                </>
              ),
            },
          ]}
        />
      </Section>

      <CtaBand
        title="See your numbers first"
        text="A 20-minute call is enough to tell whether an assessment would pay for itself in your case."
      />
    </>
  );
}
