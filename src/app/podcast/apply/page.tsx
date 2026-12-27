import { ButtonLink, Card, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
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
        <h3 className="mt-10 font-bold">Probably not a fit</h3>
        <ul className="mt-3 max-w-3xl list-disc space-y-1 pl-5 text-muted">
          {notFit.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Section>

      <Section tint kicker="How" title="The Email">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="leading-relaxed">
              The button opens an email to the SageQuest inbox with these questions already in it. Answer them the way you
              would say them out loud.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {ask.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="mt-6">
              <ButtonLink href={applyHref}>Apply</ButtonLink>
            </p>
            <p className="mt-4 text-sm text-muted">
              No mail app on this device? Write to <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink> with the
              same answers.
            </p>
          </div>
          <div>
            <h3 className="font-bold">What happens next</h3>
            <ol className="mt-3 list-decimal space-y-3 pl-5 leading-relaxed text-muted">
              <li>Sage reads every application himself.</li>
              <li>If it fits, a short call follows to shape the conversation.</li>
              <li>Then a recording date, remote or in Granada.</li>
            </ol>
            <p className="mt-6 text-sm text-muted">
              Representing a company that wants to work with the show? The <TextLink href="/contact/">contact page</TextLink>{" "}
              is the right door.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
