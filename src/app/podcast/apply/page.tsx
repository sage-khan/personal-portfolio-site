import { Check, X } from "lucide-react";
import { ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Be a Guest on the SageQuest Podcast",
  description:
    "Apply to be a guest on the SageQuest Podcast. For people who do the work, in any field, with one idea worth an hour of conversation.",
  path: "/podcast/apply/",
  og: "podcast",
});

const fit = [
  { title: "You do the work", text: "You build, research, lead, teach, serve or make things. Commentary on other people's work is not enough." },
  { title: "Something to show", text: "A product, a paper, a course, a body of work or a result someone can look up. One link will do." },
  { title: "A point of view", text: "One idea you would defend for an hour, even if most of your field disagrees." },
];

const notFit = [
  "A product launch, a pitch or fundraising news",
  "An agency or PR team applying on someone else's behalf",
  "Talking points you would rather read than discuss",
];

const steps = [
  { title: "Reading", text: "Sage reads every application." },
  { title: "A short call", text: "If it fits, we shape the conversation together." },
  { title: "Recording", text: "A date for the episode, remote or in Granada." },
];

const ask = [
  "Your name, role and where you are based",
  "A link to your work, and what it is in two sentences",
  "One result it has produced that a listener could check",
  "The idea you would defend on the show, in your own words",
  "What most people get wrong about your field",
  "Your language (English, Urdu or both) and whether you would record remotely or in person",
  "A past talk or podcast if you have one, so the host can hear how you explain things",
];

const body = [
  "Name:",
  "Role and organisation:",
  "City and country:",
  "Link to my work:",
  "The work in two sentences:",
  "One result a listener could check:",
  "The idea I would defend on the show:",
  "What most people get wrong about my field:",
  "Language (English, Urdu or both):",
  "Remote or in person:",
  "A past talk or podcast (optional):",
  "",
  "I am applying for myself.",
].join("\n");

const applyHref = `mailto:${site.email}?subject=${encodeURIComponent("Podcast guest application")}&body=${encodeURIComponent(body)}`;

export default function Apply() {
  return (
    <>
      <PageHeader
        kicker="The SageQuest Podcast"
        title="Be a Guest"
        intro={
          <p>
            The show is for people who do the work: engineers, researchers, founders, officers, teachers and artists. The
            application is one email and takes about fifteen minutes.
          </p>
        }
      >
        <GroundButton href={applyHref}>Apply</GroundButton>
        <ButtonLink href="/podcast/" tone="ghost-light">
          Podcast
        </ButtonLink>
      </PageHeader>

      <Section kicker="Who" title="Good Fit">
        <div className="grid gap-6 md:grid-cols-3">
          {fit.map((f) => (
            <Card key={f.title}>
              <h2 className="font-bold">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            </Card>
          ))}
        </div>
        <div className="mt-6 rounded-lg border border-panel-border bg-soft p-6">
          <h3 className="font-bold">Probably not a fit</h3>
          <ul className="mt-3 grid gap-3 text-sm text-muted md:grid-cols-3">
            {notFit.map((n) => (
              <li key={n} className="flex gap-2">
                <X size={16} className="mt-0.5 shrink-0" aria-hidden />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        tint
        kicker="How"
        title="The Email"
        intro="The button opens an email to the SageQuest inbox with these questions already in it. Answer them the way you would say them out loud."
      >
        <Card>
          <ul className="grid gap-x-8 gap-y-3 text-sm leading-relaxed md:grid-cols-2">
            {ask.map((a) => (
              <li key={a} className="flex gap-2">
                <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden />
                <span>{a}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href={applyHref}>Apply</ButtonLink>
            <p className="text-sm text-muted">
              No mail app on this device? Write to <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> with the
              same answers.
            </p>
          </div>
        </Card>
      </Section>

      <Section kicker="After" title="What Happens Next">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-lg border border-panel-border bg-panel p-6">
              <p className="display text-3xl text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-bold">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title="Here for a Company?"
        text="To sponsor an episode or make a series with the show, write through the contact page."
        primary={{ href: "/contact/", label: "Contact" }}
      />
    </>
  );
}
