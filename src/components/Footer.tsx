import Link from "next/link";
import { links, site, social } from "@/data/site";
import { asset } from "@/lib/asset";

const groups = [
  {
    title: "Work with me",
    items: [
      { href: "/work-with-me/", label: "All packages" },
      { href: "/work-with-me/sovereign-stack/", label: "Sovereign stack" },
      { href: "/work-with-me/ai-security-review/", label: "AI security review" },
      { href: "/work-with-me/iso-27001/", label: "ISO 27001" },
      { href: "/training/", label: "Training" },
      { href: "/partners/", label: "For integrators" },
    ],
  },
  {
    title: "Learn",
    items: [
      { href: "/writing/", label: "Writing" },
      { href: "/books/", label: "Books" },
      { href: "/courses/", label: "Courses" },
      { href: "/podcast/", label: "Podcast" },
      { href: "/thesis/", label: "The thesis" },
    ],
  },
  {
    title: "About",
    items: [
      { href: "/about/", label: "About me" },
      { href: "/research/", label: "Research" },
      { href: "/open-source/", label: "Open source" },
      { href: "/speaking/", label: "Speaking and media" },
      { href: "/support/", label: "Support my work" },
      { href: "/contact/", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="ground mt-auto">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/brand/sagequest-strip.png")} alt="The SageQuest" width={220} height={75} className="h-14 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">
              {site.role}. Marie Sk&#322;odowska-Curie PhD researcher on{" "}
              <a href={links.intelliwind} className="text-line hover:underline" target="_blank" rel="noreferrer">
                IntelliWind
              </a>{" "}
              at the{" "}
              <a href={links.ugr} className="text-line hover:underline" target="_blank" rel="noreferrer">
                Universidad de Granada
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {social.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="rounded-md p-1.5 opacity-80 transition-opacity hover:bg-white/10 hover:opacity-100"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(`/images/icons/${s.key}.png`)} alt="" width={20} height={20} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-line">{g.title}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {g.items.map((i) => (
                  <li key={i.href}>
                    <Link href={i.href} className="text-white/85 hover:text-white">
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 rounded-lg border border-white/15 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="font-semibold">The SageQuest newsletter</p>
            <p className="mt-1 text-sm text-white/75">Essays on AI, security, open source and the people who build them. Free.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`${links.substack}/subscribe`}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-line px-4 py-2 text-sm font-semibold text-caption hover:bg-white"
            >
              Subscribe on Substack
            </a>
            <a
              href="https://www.linkedin.com/newsletters/sagequest-7419497749416513536"
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-white/40 px-4 py-2 text-sm font-semibold hover:border-line hover:text-line"
            >
              On LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.fullName}. {site.location}.
          </p>
          <p className="flex flex-wrap gap-4">
            <Link href="/privacy/" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/aviso-legal/" className="hover:text-white">
              Aviso legal
            </Link>
            <Link href="/es/" className="hover:text-white" lang="es">
              Espa&ntilde;ol
            </Link>
            <a href={links.orcid} target="_blank" rel="noreferrer" className="hover:text-white">
              ORCID
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
