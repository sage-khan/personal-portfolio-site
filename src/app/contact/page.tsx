import { Card, PageHeader, Section, TextLink, GroundButton } from "@/components/ui";
import { SocialIcons } from "@/components/Social";
import { mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Contact Sage Khan about a project, training, speaking, the SageQuest podcast, research or anything else. Book a call or send one email.",
  path: "/contact/",
  og: "contact",
});

const purposes: { title: string; text: string; actions: { label: string; href: string }[] }[] = [
  {
    title: "Projects",
    text: "Sovereign stack, private AI, a security review, ISO 27001 or governance work. A short call is the quickest start.",
    actions: [
      { label: "Book", href: site.calendly },
      { label: "Email", href: mailto("Project enquiry") },
    ],
  },
  {
    title: "Training",
    text: "Who will attend, how many, and what should change after the course.",
    actions: [{ label: "Email", href: mailto("Training proposal request") }],
  },
  {
    title: "Speaking",
    text: "Conferences, company events, panels and interviews. The date, the audience and the format help most.",
    actions: [{ label: "Email", href: mailto("Speaking or media enquiry") }],
  },
  {
    title: "Podcast",
    text: "Guests send a short application. Sponsors and series partners write here.",
    actions: [
      { label: "Apply", href: "/podcast/apply/" },
      { label: "Partner", href: mailto("Podcast partnership") },
    ],
  },
  {
    title: "Research",
    text: "Joint papers, projects or student questions on trustworthy data, knowledge graphs and AI for energy.",
    actions: [{ label: "Email", href: mailto("Research") }],
  },
  {
    title: "Partners",
    text: "Hardware, hosting or open-source platform sellers who need the AI, security and compliance layer.",
    actions: [{ label: "Email", href: mailto("Partner enquiry") }],
  },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Get in Touch"
        intro={
          <p>
            Pick the line that fits so the message lands in the right place. Every email is read by Sage himself, and replies
            usually come within three working days.
          </p>
        }
        image={{ src: "/images/contact-talk.webp", alt: "Sage Khan in conversation with two people at a university event" }}
      >
        <GroundButton href={site.calendly}>Book a call</GroundButton>
        <SocialIcons />
      </PageHeader>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {purposes.map((p) => (
            <Card key={p.title} className="flex flex-col">
              <h2 className="text-lg font-bold">{p.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.text}</p>
              <p className="mt-5 flex gap-5 text-sm">
                {p.actions.map((a) => (
                  <TextLink key={a.label} href={a.href}>
                    {a.label}
                  </TextLink>
                ))}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint title="Direct">
        <dl className="grid max-w-3xl gap-4 sm:grid-cols-[10rem_1fr]">
          <dt className="font-semibold">Email</dt>
          <dd>
            <TextLink href={mailto("Hello")}>{site.email}</TextLink>
          </dd>
          <dt className="font-semibold">Calls</dt>
          <dd>
            <TextLink href={site.calendly}>Book a 20-minute call</TextLink>
          </dd>
          <dt className="font-semibold">Based in</dt>
          <dd>{site.location}</dd>
        </dl>
        <p className="mt-6 max-w-3xl text-sm text-muted">
          This site has no contact form and sets no cookies. Email goes straight to the SageQuest inbox. See the{" "}
          <TextLink href="/privacy/">privacy notice</TextLink>.
        </p>
      </Section>
    </>
  );
}
