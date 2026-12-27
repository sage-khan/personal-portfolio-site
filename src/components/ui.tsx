import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

type Tone = "primary" | "secondary" | "ghost-light";

const tones: Record<Tone, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  secondary: "border border-panel-border bg-panel text-foreground hover:border-accent",
  "ghost-light": "border border-white/40 text-white hover:border-line hover:text-line",
};

export function ButtonLink({
  href,
  children,
  tone = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors ${tones[tone]} ${className}`;
  const external = /^(https?:|mailto:)/.test(href);
  if (external) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Primary button that always sits on the dark SageQuest ground. */
export function GroundButton({ href, children }: { href: string; children: ReactNode }) {
  const external = /^(https?:|mailto:)/.test(href);
  const cls =
    "inline-flex items-center justify-center gap-2 rounded-md bg-line px-5 py-3 text-sm font-semibold text-caption transition-colors hover:bg-white";
  return external ? (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^(https?:|mailto:)/.test(href);
  const cls = "font-semibold text-accent underline-offset-4 hover:underline";
  return external ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Section({
  id,
  kicker,
  title,
  intro,
  children,
  className = "",
  tint = false,
}: {
  id?: string;
  kicker?: string;
  title?: string;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
  tint?: boolean;
}) {
  return (
    <section id={id} className={`${tint ? "bg-soft" : ""} ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        {(kicker || title || intro) && (
          <div className="mb-8 max-w-3xl">
            {kicker && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{kicker}</p>}
            {title && <h2 className="display mt-2 text-3xl sm:text-4xl">{title}</h2>}
            {intro && <div className="mt-3 text-base leading-relaxed text-muted">{intro}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-panel-border bg-panel p-6 ${className}`}>{children}</div>;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-panel-border px-2.5 py-0.5 text-xs font-semibold text-muted">
      {children}
    </span>
  );
}

export function PageHeader({
  kicker,
  title,
  intro,
  children,
  image,
}: {
  kicker: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  image?: { src: string; alt: string };
}) {
  return (
    <header className="ground ground-grain">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:py-20 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-line">{kicker}</p>
          <h1 className="display mt-3 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <div className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{intro}</div>}
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(image.src)}
            alt={image.alt}
            className="hidden w-full max-w-sm justify-self-end rounded-lg border-4 border-line/60 object-cover md:block"
          />
        )}
      </div>
    </header>
  );
}

export function CtaBand({
  title = "Not sure where to start?",
  text = "Book a free 20-minute call. Tell me what you run and what worries you. I will tell you honestly whether I can help, and what I would look at first.",
  primary = { href: site.calendly, label: "Book a call" },
  secondary,
}: {
  title?: string;
  text?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="ground ground-grain">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="display text-3xl">{title}</h2>
          <p className="mt-3 text-white/85">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <GroundButton href={primary.href}>{primary.label}</GroundButton>
          {secondary && (
            <ButtonLink href={secondary.href} tone="ghost-light">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="divide-y divide-panel-border rounded-lg border border-panel-border bg-panel">
      {items.map((it) => (
        <details key={it.q} className="group p-5">
          <summary className="cursor-pointer list-none font-semibold marker:hidden">
            <span className="mr-2 inline-block text-accent transition-transform group-open:rotate-90">&rsaquo;</span>
            {it.q}
          </summary>
          <div className="mt-3 pl-5 leading-relaxed text-muted">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
