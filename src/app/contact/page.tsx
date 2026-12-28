import { CalendarDays, FlaskConical, GraduationCap, Handshake, Mail, MapPin, Mic, Presentation, Server, type LucideIcon } from "lucide-react";
import { ActionCard, PageHeader, Section, TextLink, GroundButton } from "@/components/ui";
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

const purposes: { icon: LucideIcon; title: string; text: string; actions: { label: string; href: string }[] }[] = [
  {
    icon: Server,
    title: "Projects",
    text: "Sovereign stack, private AI, a security review, ISO 27001 or governance work. A short call is the quickest start.",
    actions: [
      { label: "Book", href: site.calendly },
      { label: "Email", href: mailto("Project enquiry") },
    ],
  },
  {
    icon: GraduationCap,
    title: "Training",
    text: "Who will attend, how many, and what should change after the course.",
    actions: [{ label: "Email", href: mailto("Training proposal request") }],
  },
  {
    icon: Presentation,
    title: "Speaking",
    text: "Conferences, company events, panels and interviews. The date, the audience and the format help most.",
    actions: [{ label: "Email", href: mailto("Speaking or media enquiry") }],
  },
  {
    icon: Mic,
    title: "Podcast",
    text: "Guests send a short application. Sponsors and series partners write here.",
    actions: [
      { label: "Apply", href: "/podcast/apply/" },
      { label: "Partner", href: mailto("Podcast partnership") },
    ],
  },
  {
    icon: FlaskConical,
    title: "Research",
    text: "Joint papers, projects or student questions on trustworthy data, knowledge graphs and AI for energy.",
    actions: [{ label: "Email", href: mailto("Research") }],
  },
  {
    icon: Handshake,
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
        title="Let&rsquo;s Connect"
        intro={
          <p>
            Connect with me and share your thoughts, your insights and the problems on your mind. Together we can figure out
            how to collaborate.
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
            <ActionCard key={p.title} icon={p.icon} title={p.title} actions={p.actions}>
              {p.text}
            </ActionCard>
          ))}
        </div>
      </Section>

      <Section tint title="Direct">
        <div className="grid gap-6 md:grid-cols-3">
          <ActionCard icon={Mail} title="Email" actions={[{ label: "Email", href: mailto("Hello") }]}>
            <span className="break-words">{site.email}</span>
          </ActionCard>
          <ActionCard icon={CalendarDays} title="Call" actions={[{ label: "Book a call", href: site.calendly }]}>
            A quick 20-minute conversation, online.
          </ActionCard>
          <ActionCard icon={MapPin} title="Based in">
            {site.location}
          </ActionCard>
        </div>
        <p className="mt-6 max-w-3xl text-sm text-muted">
          This site has no contact form and sets no cookies. Email goes straight to the SageQuest inbox. See the{" "}
          <TextLink href="/privacy/">privacy notice</TextLink>.
        </p>
      </Section>
    </>
  );
}
