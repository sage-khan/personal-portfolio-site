import { CtaBand, PageHeader, Section, TextLink, GroundButton, ButtonLink, Faq } from "@/components/ui";
import PackageCard from "@/components/PackageCard";
import { groups, packagesIn } from "@/data/packages";
import { mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Work with me",
  description:
    "Fixed packages for open-source company infrastructure, private AI, AI security reviews, ISO 27001, corporate training, writing and talks.",
  path: "/work-with-me/",
  og: "work-with-me",
});

export default function WorkWithMe() {
  return (
    <>
      <PageHeader
        kicker="Work with me"
        title="Packages, not open-ended hours"
        intro={
          <>
            <p>
              Each package has a clear scope, a length and a written result. Small work has a fixed price. Larger work starts
              with a short call and a written proposal.
            </p>
            <p className="mt-3 text-white/70">{site.priceNote}</p>
          </>
        }
        image={{ src: "/images/arms-wide.webp", alt: "Sage Khan with his arms open" }}
      >
        <GroundButton href={site.calendly}>Book an intro call</GroundButton>
        <ButtonLink href={mailto("Proposal request")} tone="ghost-light">
          Email a brief
        </ButtonLink>
      </PageHeader>

      <nav aria-label="Package groups" className="border-b border-panel-border bg-panel">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 py-4 text-sm font-semibold">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="text-accent hover:underline">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {groups.map((g, i) => (
        <Section key={g.id} id={g.id} tint={i % 2 === 1} kicker="Packages" title={g.title} intro={g.intro}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packagesIn(g.id).map((p) => (
              <PackageCard key={p.id} p={p} />
            ))}
          </div>
        </Section>
      ))}

      <Section title="Questions buyers ask">
        <Faq
          items={[
            {
              q: "Where do you work?",
              a: "From Granada, Spain. Most work is remote. Training days and workshops can be on site; travel is agreed in the proposal.",
            },
            {
              q: "Do you work in Spanish?",
              a: (
                <>
                  Yes, at a working level (B2), and my proposals and reports can be in Spanish. See the{" "}
                  <TextLink href="/es/servicios/">Spanish pages</TextLink>.
                </>
              ),
            },
            {
              q: "How do I pay?",
              a: "By bank transfer against an invoice, in the stages set out in the proposal. Prices exclude VAT.",
            },
            {
              q: "Can you sign an NDA?",
              a: "Yes. I also keep client names off this site unless a client asks to be named.",
            },
            {
              q: "What if I only need one hour?",
              a: "Book the expert call. I read your material first, we talk for an hour, and you get a one-page note with next steps.",
            },
            {
              q: "Do you resell software or hardware?",
              a: "No. You buy any subscriptions and hardware straight from the vendor, so my advice is not tied to a margin.",
            },
          ]}
        />
      </Section>

      <CtaBand />
    </>
  );
}
