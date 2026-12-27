import { ButtonLink, CtaBand, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import ArticleList from "@/components/ArticleList";
import PackageCard from "@/components/PackageCard";
import { pkg } from "@/data/packages";
import { links } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Writing",
  description:
    "Essays by Sage Khan on AI, cybersecurity, open source, governance and Pakistan's technology choices. Substack first, Medium and LinkedIn after.",
  path: "/writing/",
  og: "writing",
});

export default function Writing() {
  return (
    <>
      <PageHeader
        kicker="Writing"
        title="Essays on AI, security and open source"
        intro={
          <p>
            The long version of each piece goes out on Substack, with sources and the notes that do not fit anywhere else.
            A shorter version follows on Medium, and the SageQuest newsletter on LinkedIn carries the highlights.
          </p>
        }
      >
        <GroundButton href={`${links.substack}/subscribe`}>Subscribe on Substack</GroundButton>
        <ButtonLink href={links.medium} tone="ghost-light">
          Follow on Medium
        </ButtonLink>
        <ButtonLink href="https://www.linkedin.com/newsletters/sagequest-7419497749416513536" tone="ghost-light">
          LinkedIn newsletter
        </ButtonLink>
      </PageHeader>

      <Section kicker="Latest" title="Recent essays" intro="This list is read from the Substack and Medium feeds each time the site is built.">
        <ArticleList limit={24} />
        <p className="mt-6 text-sm">
          Older pieces are in the <TextLink href={`${links.substack}/archive`}>Substack archive</TextLink> and on{" "}
          <TextLink href={links.medium}>Medium</TextLink>.
        </p>
      </Section>

      <Section tint kicker="Commission a piece" title="Writing for your company">
        <div className="grid gap-6 md:grid-cols-2">
          <PackageCard p={pkg("article")} />
          <PackageCard p={pkg("white-paper")} />
        </div>
      </Section>

      <CtaBand
        title="One email when something new is out"
        text="Free, and you can unsubscribe with one click."
        primary={{ href: `${links.substack}/subscribe`, label: "Subscribe" }}
      />
    </>
  );
}
