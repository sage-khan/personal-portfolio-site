import { ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import { SocialIcons } from "@/components/Social";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "The SageQuest Podcast",
  description:
    "The SageQuest Podcast: exploring and understanding the digital and physical world. AI, security, open source, philosophy, psychology and science, on YouTube with clips on Instagram, TikTok and Facebook.",
  path: "/podcast/",
  og: "podcast",
});

const channels = [
  { key: "youtube", label: "YouTube", href: links.youtube },
  { key: "instagram", label: "Instagram", href: links.instagram },
  { key: "tiktok", label: "TikTok", href: links.tiktok },
  { key: "facebook", label: "Facebook", href: links.facebook },
  { key: "linkedin", label: "SageQuest on LinkedIn", href: links.linkedinPage },
  { key: "substack", label: "Substack", href: links.substack },
  ...(site.mirrorsLive
    ? [
        { key: "vimeo", label: "Vimeo", href: links.vimeo },
        { key: "rumble", label: "Rumble", href: links.rumble },
      ]
    : []),
];

const themes = [
  { title: "AI and security", text: "How the systems work, how they break, and who answers when they do." },
  { title: "Open source", text: "Owning your tools and your data, and what that costs in practice." },
  { title: "Mind and philosophy", text: "Psychology, Stoicism and the habits that keep a person steady under pressure." },
  { title: "Science", text: "Research explained by the people doing it, without the press-release gloss." },
  { title: "Careers and growth", text: "Changing fields, learning fast and building a career across countries." },
  { title: "Tech and society", text: "Pakistan, Europe and the choices governments make about technology." },
];

const formats = [
  { title: "Conversations", text: "Long, unhurried talks with engineers, researchers, founders, officers and teachers." },
  { title: "Solo", text: "Short explainers on one idea, one paper or one piece of news, with the sources on screen." },
  { title: "Lessons", text: "Free courses, starting with Learn Linux with Rahim Ali, with notes and labs on GitHub." },
];

export default function Podcast() {
  return (
    <>
      <PageHeader
        kicker="The SageQuest Podcast"
        title="Exploring and understanding the digital and physical world"
        intro={
          <p>
            Technology next to philosophy, psychology and science, with the people who work on them. Every episode goes up
            on several platforms, so nothing disappears when one of them changes its rules.
          </p>
        }
        image={{ src: "/images/looking-back.webp", alt: "Sage Khan in a long black coat, looking back over his shoulder" }}
      >
        <GroundButton href={links.youtube}>Watch</GroundButton>
        <ButtonLink href="/podcast/apply/" tone="ghost-light">
          Be a guest
        </ButtonLink>
        <SocialIcons items={channels} />
      </PageHeader>

      <Section kicker="Topics" title="Themes">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((t) => (
            <Card key={t.title}>
              <h3 className="font-bold">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint kicker="On the channel" title="Formats">
        <div className="grid gap-6 md:grid-cols-3">
          {formats.map((f) => (
            <div key={f.title} className="border-l-4 border-accent pl-5">
              <h3 className="display text-2xl">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8">
          <ButtonLink href={links.linuxCourse}>Linux course</ButtonLink>
        </p>
      </Section>

      <Section kicker="Guests" title="Your Story">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="leading-relaxed">
              The show looks for people who do the work, in any field, and who hold one idea they would defend for an hour.
              A big title matters less than something a listener can check.
            </p>
            <p className="mt-6">
              <ButtonLink href="/podcast/apply/">Apply</ButtonLink>
            </p>
          </div>
          <div>
            <h3 className="font-bold">Partners</h3>
            <p className="mt-2 leading-relaxed text-muted">
              Companies that want to sponsor an episode or a season, or to make a series together, write through the
              contact page. The guest form is for guests only.
            </p>
            <p className="mt-4">
              <TextLink href="/contact/">Contact</TextLink>
            </p>
          </div>
        </div>
      </Section>

      <Section tint kicker="Support" title="Keep It Free">
        <p className="max-w-3xl leading-relaxed">
          Episodes and courses stay free. For those who want to back the work, a membership with early videos and live Q&amp;A is on its way.{" "}
          <TextLink href="/support/">Support</TextLink>
        </p>
      </Section>

      <CtaBand
        title="On the Mic?"
        text="Tell the show about your work and the conversation you have in mind."
        primary={{ href: "/podcast/apply/", label: "Apply" }}
        secondary={{ href: "/contact/", label: "Partner" }}
      />
    </>
  );
}
