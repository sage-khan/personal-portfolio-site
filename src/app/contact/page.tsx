import { Card, PageHeader, Section, TextLink, GroundButton } from "@/components/ui";
import { links, mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contact",
  description: "Contact Sage Khan about a project, training, speaking, media, research or anything else. Book a call or send one email.",
  path: "/contact/",
  og: "contact",
});

const purposes = [
  {
    title: "A project",
    text: "Sovereign stack, private AI, a security review, ISO 27001 or governance work. A short call is the quickest start.",
    action: { label: "Book a call", href: site.calendly },
    alt: { label: "or email a brief", href: mailto("Project enquiry") },
  },
  {
    title: "Training",
    text: "Tell me who will attend, how many, and what should change after the course.",
    action: { label: "Request a proposal", href: mailto("Training proposal request") },
  },
  {
    title: "Speaking and media",
    text: "Conferences, company events, podcasts and interviews. Send the date, the audience and the format.",
    action: { label: "Send an enquiry", href: mailto("Speaking or media enquiry") },
  },
  {
    title: "Partners and integrators",
    text: "You sell hardware, hosting or open-source platforms and need the AI, security and compliance layer.",
    action: { label: "Partner enquiry", href: mailto("Partner enquiry") },
  },
  {
    title: "Research",
    text: "Joint papers, projects or student questions about trustworthy data, knowledge graphs and AI for energy.",
    action: { label: "Write to me", href: mailto("Research") },
  },
  {
    title: "Anything else",
    text: "Writing commissions, the podcast, the books, or a question that fits none of the above.",
    action: { label: "Email me", href: mailto("Hello") },
  },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="One message, one place"
        intro={
          <p>
            Pick the line that fits, so your message reaches the right list. I read everything myself and aim to reply within
            three working days.
          </p>
        }
        image={{ src: "/images/headshot-white.webp", alt: "Portrait of Sage Khan in a white T-shirt" }}
      >
        <GroundButton href={site.calendly}>Book a call</GroundButton>
      </PageHeader>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {purposes.map((p) => (
            <Card key={p.title} className="flex flex-col">
              <h2 className="text-lg font-bold">{p.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.text}</p>
              <p className="mt-5 text-sm">
                <TextLink href={p.action.href}>{p.action.label}</TextLink>
                {p.alt && (
                  <>
                    {" "}
                    <span className="text-muted">
                      <TextLink href={p.alt.href}>{p.alt.label}</TextLink>
                    </span>
                  </>
                )}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint title="Direct">
        <dl className="grid max-w-3xl gap-4 sm:grid-cols-[10rem_1fr]">
          <dt className="font-semibold">Email</dt>
          <dd>
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
          </dd>
          <dt className="font-semibold">Book a call</dt>
          <dd>
            <TextLink href={site.calendly}>calendly.com/sagekhan</TextLink>
          </dd>
          <dt className="font-semibold">LinkedIn</dt>
          <dd>
            <TextLink href={links.linkedin}>linkedin.com/in/sagekhan</TextLink>
          </dd>
          <dt className="font-semibold">Based in</dt>
          <dd>{site.location}. I work in English, Urdu and Spanish.</dd>
        </dl>
        <p className="mt-6 max-w-3xl text-sm text-muted">
          This site has no contact form and sets no cookies. Email goes straight to my inbox. See the{" "}
          <TextLink href="/privacy/">privacy notice</TextLink>.
        </p>
      </Section>
    </>
  );
}
