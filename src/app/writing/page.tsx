import { Check } from "lucide-react";
import { ButtonLink, Card, CtaBand, PageHeader, Section } from "@/components/ui";
import { PlatformButton } from "@/components/Social";
import { PlatformShelves } from "@/components/ArticleList";
import { pkg, formatPrice } from "@/data/packages";
import { newsletter } from "@/data/newsletter";
import { links, mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Authoring",
  description:
    "Writing by Sage Khan on AI, security, open-source technology, and the choices countries and companies make about them. Articles, white papers and technical writing for companies.",
  path: "/writing/",
  og: "writing",
});

function from(id: string) {
  const p = pkg(id);
  return site.showPrices && p.from ? `${formatPrice(p.from)}, excl. VAT` : "Fixed price, agreed before we start";
}

const services = [
  {
    title: "Articles",
    points: ["Thought leadership", "Reviews of books, products and papers", "Personal and opinion pieces", "Bylined or ghostwritten"],
    price: from("article"),
  },
  {
    title: "White papers",
    points: ["4,000 to 8,000 words, fully sourced", "Diagrams that carry the argument", "A review round with your own experts"],
    price: from("white-paper"),
  },
  {
    title: "Technical writing",
    points: ["Documentation and user guides", "Tutorials and how-to guides", "Course material and lab manuals", "Security policies and procedures"],
    price: "Priced per project",
  },
];

export default function Writing() {
  return (
    <>
      <PageHeader
        kicker="Writing"
        title="Authoring"
        intro={
          <p>
            How technology changes the people and places that use it. I write about AI and its limits, security and the
            trust behind it, open-source technology and who controls it, and the choices countries and companies make
            about all three. Philosophy, history and the odd film find their way in too.
          </p>
        }
        image={{ src: "/images/writing-hand.webp", alt: "Sage Khan writing by hand in a notebook" }}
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
        <PlatformButton icon="patreon" href={site.patreon.url}>
          Patreon
        </PlatformButton>
      </PageHeader>

      <Section kicker="Newsletters" title="Where to Read">
        <PlatformShelves linkedin={newsletter} />
      </Section>

      <Section tint kicker="Services" title="Writing">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <Card key={s.title} className="flex flex-col">
              <h3 className="text-lg font-bold">{s.title}</h3>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">{s.price}</p>
              <div className="mt-4">
                <ButtonLink href={mailto(`Writing: ${s.title}`)}>Enquire</ButtonLink>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBand
        title="The SageQuest"
        text="Thoughts and insights on AI, security, open-source technology and the people who build them."
        primary={{ href: `${links.substack}/subscribe`, label: "Subscribe" }}
      />
    </>
  );
}
