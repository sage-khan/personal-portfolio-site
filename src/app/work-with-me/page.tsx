import { CtaBand, PageHeader, Section, TextLink, GroundButton, ButtonLink, Faq } from "@/components/ui";
import PackageCard from "@/components/PackageCard";
import { groups, packagesIn } from "@/data/packages";
import { mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Fixed packages for open-source company infrastructure, private AI, AI security reviews, ISO 27001, corporate training, writing and talks.",
  path: "/work-with-me/",
  og: "work-with-me",
});

export default function WorkWithMe() {
  return (
    <>
      <PageHeader
        kicker="Services"
        title="AI and Infrastructure You Own and Trust"
        intro={
          <>
            <p>
              Welcome. I help companies run private AI and open-source infrastructure on their own terms, secure it, and
              train their teams to keep it running.
            </p>
            <p className="mt-3">
              Each package below has a clear scope, a length and a written result. Not sure where to start? Take
              a quick 20-minute call and we will work it out together.
            </p>
            <p className="mt-3 text-white/70">{site.priceNote}</p>
          </>
        }
        image={{ src: "/images/arms-wide.webp", alt: "Sage Khan with his arms open" }}
      >
        <GroundButton href={site.calendly}>Book a call</GroundButton>
        <ButtonLink href={mailto("Proposal request")} tone="ghost-light">
          Email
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

      <Section title="Questions">
        <Faq
          items={[
            {
              q: "Where are you based?",
              a: "I am based in Granada, Spain, and most of my work is remote. Training days and workshops can be held on site, with travel agreed in the proposal.",
            },
            {
              q: "Do you work in Spanish?",
              a: (
                <>
                  Yes. I work in Spanish at a professional level (B2), and proposals and reports can be written in Spanish.
                  The <TextLink href="/es/servicios/">Spanish pages</TextLink> have the details.
                </>
              ),
            },
            {
              q: "How does payment work?",
              a: "You pay by bank transfer against an invoice, in the stages set out in the proposal. All prices exclude VAT.",
            },
            {
              q: "Will you sign an NDA?",
              a: "Yes, gladly. Client names also stay off this site unless a client asks to be named.",
            },
            {
              q: "What if I only need an hour?",
              a: "Book an expert call. I read your material beforehand, we talk for an hour, and you receive a one-page note with the next steps.",
            },
            {
              q: "Do you resell software or hardware?",
              a: "No. You buy subscriptions and hardware directly from the vendor, so my advice is never tied to a margin.",
            },
          ]}
        />
      </Section>

      <CtaBand />
    </>
  );
}
