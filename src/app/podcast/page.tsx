import { ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import { SocialIcons } from "@/components/Social";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "The SageQuest Podcast",
  description:
    "The SageQuest Podcast with Sage Khan: navigating human experience and excellence in the physical, mental, spiritual and digital realm. Technology, philosophy, psychology and science.",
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
  { title: "Lessons", text: "Learn Linux as taught by Rahim Ali, my late mentor, with notes and labs on GitHub." },
];

export default function Podcast() {
  return (
    <>
      <PageHeader
        kicker="The SageQuest Podcast"
        title="Navigating Human Experience and Excellence"
        intro={
          <p>
            Conversations on the physical, mental, spiritual and digital sides of life. Technology sits next to philosophy,
            psychology and science, so you leave each episode with one idea you can use and a few questions worth keeping.
          </p>
        }
        image={{ src: "/images/sagequest-podcast-thinking.webp", alt: "The SageQuest Podcast with Sage Khan, hand on chin, deep in thought" }}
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
              contact page.
            </p>
            <p className="mt-4">
              <TextLink href="/contact/">Contact</TextLink>
            </p>
          </div>
        </div>
      </Section>

      <Section tint kicker="Support" title="Keep It Free">
        <p className="max-w-3xl leading-relaxed">
          Episodes and courses stay free. If they help you, you can back the work and keep it that way.{" "}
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
