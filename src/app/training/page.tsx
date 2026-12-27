import { ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section, Tag, TextLink } from "@/components/ui";
import PackageCard from "@/components/PackageCard";
import { trainingCourses } from "@/data/work";
import { pkg } from "@/data/packages";
import { mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Corporate training",
  description:
    "Corporate courses with hands-on labs: AI for project managers, incident response and digital forensics, private AI, ISO 27001 and supplier risk, and auditing AI systems.",
  path: "/training/",
  og: "training",
});

const formats = [
  { title: "On site", text: "At your office, for groups of up to 15. Larger groups split into two days." },
  { title: "Online, live", text: "Half days work better than full days on a screen. Labs run in the browser or on your machines." },
  { title: "Built for you", text: "Your sector, your tools and your own incidents or projects as the worked examples." },
];

export default function Training() {
  return (
    <>
      <PageHeader
        kicker="Training"
        title="Courses where people practise, not just listen"
        intro={
          <p>
            I have taught at universities, trained officers and engineers, and written video courses for EC-Council
            Learning. Every course here has labs, a workbook and a short assessment, and each one is built around the work
            your people do on Monday morning.
          </p>
        }
        image={{ src: "/images/teaching-lectern.webp", alt: "Sage Khan teaching a class from a lectern" }}
      >
        <GroundButton href={mailto("Training proposal request")}>Request a proposal</GroundButton>
        <ButtonLink href={site.calendly} tone="ghost-light">
          Book a call
        </ButtonLink>
      </PageHeader>

      <Section kicker="Catalogue" title="Courses">
        <div className="grid gap-6 md:grid-cols-2">
          {trainingCourses.map((c) => (
            <Card key={c.title} className="flex flex-col">
              <h3 className="text-lg font-bold">{c.title}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">{c.format}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.topics.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="mt-auto pt-5">
                <ButtonLink href={mailto(`Course outline request: ${c.title}`)} tone="secondary">
                  Ask for the outline
                </ButtonLink>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint kicker="Formats" title="How it is delivered">
        <div className="grid gap-6 md:grid-cols-3">
          {formats.map((f) => (
            <Card key={f.title}>
              <h3 className="font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
          Companies in Spain can often fund training through their FUNDAE credit. Ask me about the course documents the
          scheme needs.
        </p>
      </Section>

      <Section kicker="Packages" title="Pricing">
        <div className="grid gap-6 md:grid-cols-3">
          {["training-day", "exec-briefing", "course-design"].map((id) => (
            <PackageCard key={id} p={pkg(id)} hideDetails />
          ))}
        </div>
        <p className="mt-6 text-sm">
          Looking for a recorded course instead? <TextLink href="/courses/">See my published courses</TextLink>.
        </p>
      </Section>

      <CtaBand
        title="Plan a course for your team"
        text="Tell me who will attend, what they do day to day and what should change after the course. I will send an outline and a proposal."
        primary={{ href: mailto("Training proposal request"), label: "Request a proposal" }}
        secondary={{ href: site.calendly, label: "Book a call" }}
      />
    </>
  );
}
