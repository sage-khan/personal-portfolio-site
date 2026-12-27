import { CtaBand, PageHeader, Section, TextLink } from "@/components/ui";
import { PlatformButton } from "@/components/Social";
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
        title="Essays"
        intro={
          <p>
            AI, security, open source and the choices countries and companies make about technology. The long version of
            each piece goes out on Substack, with sources and the notes that fit nowhere else. Medium gets a shorter cut,
            and the SageQuest newsletter on LinkedIn carries the highlights.
          </p>
        }
        image={{ src: "/images/writing-laptop.webp", alt: "Sage Khan writing on a laptop in front of a whiteboard", credit: "Nauman Khan Photography" }}
      >
        <PlatformButton icon="substack" href={`${links.substack}/subscribe`}>
          Substack
        </PlatformButton>
        <PlatformButton icon="medium" href={links.medium}>
          Medium
        </PlatformButton>
        <PlatformButton icon="linkedin" href={links.linkedinNewsletter}>
          LinkedIn
        </PlatformButton>
      </PageHeader>

      <Section kicker="Writing" title="Latest">
        <ArticleList limit={24} />
        <p className="mt-6 text-sm">
          Older pieces live in the <TextLink href={`${links.substack}/archive`}>Substack</TextLink> archive and on{" "}
          <TextLink href={links.medium}>Medium</TextLink>.
        </p>
      </Section>

      <Section tint kicker="For companies" title="Commissions">
        <div className="grid gap-6 md:grid-cols-2">
          <PackageCard p={pkg("article")} />
          <PackageCard p={pkg("white-paper")} />
        </div>
      </Section>

      <CtaBand
        title="Newsletter"
        text="One email when something new is out. Free, and one click to leave."
        primary={{ href: `${links.substack}/subscribe`, label: "Subscribe" }}
      />
    </>
  );
}
