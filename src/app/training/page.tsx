import { Check } from "lucide-react";
import { ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section, Tag, TextLink } from "@/components/ui";
import PackageCard from "@/components/PackageCard";
import { courses } from "@/data/work";
import { formatPrice, pkg } from "@/data/packages";
import { kinds, trainingIn, type TrainingItem } from "@/data/training";
import { mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Training and workshops",
  description:
    "Public workshops, team training and bootcamps with hands-on labs: AI for project managers, incident response and digital forensics on Linux, private AI, open-source company infrastructure, AI agent security, ISO 27001 and AI governance.",
  path: "/training/",
  og: "training",
});

const formats = [
  { title: "On site", text: "At your office, for groups of up to 15 unless a course says otherwise. Travel is agreed in the proposal." },
  { title: "Online, live", text: "Half days work better than full days on a screen. Labs run in the browser or on your own machines." },
  { title: "Built for you", text: "Your sector, your tools and your own projects or incidents as the worked examples." },
];

const statusText: { s: TrainingItem["status"]; text: string }[] = [
  { s: "Ready to run", text: "Materials, labs and assessments are written, and the course can be booked for the next free dates." },
  { s: "Ready to plan", text: "Built from work I do for clients. The outline is fitted to your group before booking, so allow two to three weeks." },
  { s: "Designed, labs in build", text: "Outline and brochure are done. The labs are being finished, and first dates are agreed with you." },
];

function priceLine(t: TrainingItem) {
  if (site.showPrices && t.from) return `${formatPrice(t.from)}, excl. VAT`;
  return t.kind === "workshop" ? "Per seat" : "Priced in a written proposal";
}

function TrainingCard({ t }: { t: TrainingItem }) {
  const ask =
    t.kind === "workshop"
      ? { href: mailto(`Workshop interest: ${t.title}`), label: "Register interest" }
      : { href: mailto(`Course outline request: ${t.title}`), label: "Ask for the outline" };
  return (
    <article className="flex h-full flex-col rounded-lg border border-panel-border bg-panel p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-bold leading-snug">{t.title}</h3>
        <Tag>{t.status}</Tag>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{t.audience}</p>
      <ul className="mt-4 space-y-2 text-sm">
        {t.outcomes.map((o) => (
          <li key={o} className="flex gap-2">
            <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <span>{o}</span>
          </li>
        ))}
      </ul>
      {t.note && <p className="mt-4 text-sm italic text-muted">{t.note}</p>}
      <div className="mt-auto pt-5">
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
          <dt className="font-semibold">Length</dt>
          <dd className="text-muted">{t.editions.join("; ")}</dd>
          <dt className="font-semibold">Delivery</dt>
          <dd className="text-muted">{t.delivery}</dd>
          <dt className="font-semibold">Price</dt>
          <dd className="text-muted">{priceLine(t)}</dd>
        </dl>
        <div className="mt-5">
          <ButtonLink href={ask.href} tone={t.kind === "workshop" ? "primary" : "secondary"}>
            {ask.label}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

export default function Training() {
  return (
    <>
      <PageHeader
        kicker="Training"
        title="Courses where people practise, not just listen"
        intro={
          <p>
            I have taught at universities, trained officers and engineers, and written video courses for EC-Council
            Learning. Every course here has labs, and each one is built around the work your people do on Monday morning.
            Open workshops are sold per seat, while team courses and bootcamps are priced for the group.
          </p>
        }
        image={{ src: "/images/teaching-lectern.webp", alt: "Sage Khan teaching a class from a lectern" }}
      >
        <GroundButton href={mailto("Training proposal request")}>Request a proposal</GroundButton>
        <ButtonLink href={site.calendly} tone="ghost-light">
          Book a call
        </ButtonLink>
      </PageHeader>

      <nav aria-label="Training formats" className="border-b border-panel-border bg-panel">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 py-4 text-sm font-semibold">
          {kinds.map((k) => (
            <li key={k.id}>
              <a href={`#${k.id}`} className="text-accent hover:underline">
                {k.title}
              </a>
            </li>
          ))}
          <li>
            <a href="#self-paced" className="text-accent hover:underline">
              Self-paced courses
            </a>
          </li>
          <li>
            <a href="#briefings" className="text-accent hover:underline">
              Briefings and course design
            </a>
          </li>
        </ul>
      </nav>

      {kinds.map((k, i) => (
        <Section key={k.id} id={k.id} tint={i % 2 === 1} kicker="Training" title={k.title} intro={k.intro}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trainingIn(k.id).map((t) => (
              <TrainingCard key={t.id} t={t} />
            ))}
          </div>
        </Section>
      ))}

      <Section id="self-paced" tint kicker="Training" title="Self-paced courses">
        <div className="grid gap-6 md:grid-cols-2">
          {courses.map((c) => (
            <Card key={c.title} className="flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-accent">{c.who}</p>
                <Tag>{c.status}</Tag>
              </div>
              <h3 className="mt-2 text-lg font-bold">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.text}</p>
              {c.url && (
                <div className="mt-5">
                  <ButtonLink href={c.url} tone="secondary">
                    {c.cta}
                  </ButtonLink>
                </div>
              )}
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          The platform that sells each EC-Council course sets its price. The Linux course is free.
        </p>
      </Section>

      <Section id="briefings" kicker="Packages" title="Briefings and course design">
        <div className="grid gap-6 md:grid-cols-3">
          {["training-day", "exec-briefing", "course-design"].map((id) => (
            <PackageCard key={id} p={pkg(id)} hideDetails />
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
        <h3 className="mt-10 font-bold">What the status on each course means</h3>
        <dl className="mt-3 grid max-w-3xl gap-3 text-sm">
          {statusText.map((x) => (
            <div key={x.s}>
              <dt className="font-semibold">{x.s}</dt>
              <dd className="text-muted">{x.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
          Each participant gets a certificate of attendance with the dates, hours and topics. These are not vendor
          certifications. Companies in Spain can often fund training through their FUNDAE credit, so ask me about the
          course documents the scheme needs. {site.priceNote}
        </p>
        <p className="mt-3 text-sm">
          Looking for a recorded course? <TextLink href="/courses/">See my published courses</TextLink>.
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
