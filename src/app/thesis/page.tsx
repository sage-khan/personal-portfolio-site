import { CtaBand, PageHeader, Section, TextLink } from "@/components/ui";
import { links } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "The thesis: own your stack, own your data, own your AI",
  description:
    "Why a company should run on tools it controls and keep its data and AI on its own ground. The worldview behind Sage Khan's consulting, training and writing.",
  path: "/thesis/",
  og: "thesis",
});

export default function Thesis() {
  return (
    <>
      <PageHeader
        kicker="The thesis"
        title="Own your stack. Own your data. Own your AI."
        intro={<p>The idea behind everything I sell, teach and write. It is short on purpose.</p>}
      />
      <Section>
        <article className="prose-site mx-auto max-w-3xl text-[1.05rem]">
          <p>
            Most companies no longer run their own business systems. They rent them. Mail, files, chat, identity, finance and
            now AI all sit with a handful of vendors, under terms the vendor can change at the next renewal. For years that
            was a fair trade. Somebody else patched the servers, and the bill was predictable.
          </p>
          <p>
            The trade has shifted. Prices move after you are locked in. Plans you depend on get retired. Your data is
            processed in places you cannot inspect, under laws you did not choose. And the newest tools ask for something
            older software never did, namely your documents, your customers&apos; questions and the reasoning of your staff, to be
            sent out so a model somewhere else can work on them.
          </p>

          <h2>Ownership is a security property</h2>
          <p>
            Years at sea teach a simple habit. You do not depend on what you cannot inspect or repair. It carries straight
            into company IT. A system you control can be audited, patched on your schedule and
            restored from your own backups. A system you rent can only be trusted.
          </p>
          <p>
            Open source is the practical way to get that control without writing everything yourself. The code is readable.
            The data formats are open, so you can leave. Mature projects exist for almost every layer a company needs, from
            identity to files to monitoring. The missing piece is a method for choosing, moving and running that software
            without breaking the business.
          </p>

          <h2>Open source is not free, and that is fine</h2>
          <p>
            My book <em>Open for Business</em>, written with my late mentor Rahim Ali, spends many pages on what goes wrong.
            Licences change when a company that sponsors a project decides it wants more revenue. Communities split.
            Unpatched self-hosted servers are worse than a well-run SaaS. Owning your stack means owning its upkeep, and the
            honest cost comparison includes the people who will run it.
          </p>
          <p>
            The useful question is which layers you should own, in which order, and what you keep renting because it is
            worth the price. Answering it takes a calculation, done with the numbers in front of the people who will pay for
            the result.
          </p>

          <h2>AI raises the stakes</h2>
          <p>
            Language models are the first business tool that works best when you hand it everything you know. That is
            exactly why it should run where your knowledge already lives. Models that run on a company&apos;s own servers are
            now good enough for search, drafting and analysis over its documents. They answer with citations, they respect
            the same permissions as the file server, and nothing leaves the building.
          </p>
          <p>
            The same logic applies to checking AI. If you cannot see the data a model used, the tools it called and the
            answer it gave, you cannot audit it. Under the EU AI Act, and under plain common sense, you will be asked to.
          </p>

          <h2>What this means in practice</h2>
          <ul>
            <li>Know what you run, where your data sits and who can reach it. Write it down.</li>
            <li>Own the layers that hold your identity, your documents and your AI. Rent the rest on purpose.</li>
            <li>Move in small, reversible steps. A pilot with tested backups beats a big-bang migration.</li>
            <li>Train your own people to run it. Independence from one vendor should not become dependence on one consultant.</li>
            <li>Keep logs and evidence by default, so the audit is a printout rather than a project.</li>
          </ul>
          <p>
            None of this is new. It is how navies, banks and power grids have thought about critical systems for a long
            time. What is new is that small and mid-size companies can now afford to think the same way.
          </p>
          <p>
            I write about these questions on <TextLink href={links.substack}>Substack</TextLink>, and I do this work for
            clients through the <TextLink href="/work-with-me/sovereign-stack/">sovereign stack</TextLink> packages.
          </p>
        </article>
      </Section>
      <CtaBand
        title="Want to see what this means for your company?"
        text="Start with a 20-minute call. If an assessment makes sense, you will get a fixed price before anything starts."
      />
    </>
  );
}
