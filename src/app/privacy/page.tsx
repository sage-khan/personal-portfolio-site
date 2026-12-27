import { PageHeader, Section, TextLink } from "@/components/ui";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Privacy",
  description: "What this website collects, and what it does not.",
  path: "/privacy/",
});

export default function Privacy() {
  return (
    <>
      <PageHeader kicker="Legal" title="Privacy" />
      <Section>
        <div className="prose-site max-w-3xl">
          <p>
            This is a static website. It has no contact form, no comments, no login, no advertising and no tracking
            scripts, and it sets no cookies. Your choice of light or dark theme is kept in your own browser&apos;s local
            storage and is never sent anywhere.
          </p>

          <h2>Who is responsible</h2>
          <p>
            {site.fullName}, {site.location}. Contact: <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>. The
            full identification details required by Spanish law are in the{" "}
            <TextLink href="/aviso-legal/">aviso legal</TextLink>.
          </p>

          <h2>When you email me</h2>
          <p>
            If you write to me, I receive your name, email address and whatever you put in the message. I use it only to
            answer you and, if we work together, to prepare the proposal and the contract. I keep business correspondence
            for as long as tax and contract law require, and delete the rest when it is no longer needed. The legal basis is
            your request (GDPR article 6(1)(b)) or my legitimate interest in answering you (article 6(1)(f)).
          </p>

          <h2>When you book a call</h2>
          <p>
            Bookings are handled by Calendly, which has its own privacy policy. I receive the details you enter there.
          </p>

          <h2>Hosting</h2>
          <p>
            The site is served by a hosting provider that keeps short technical logs (such as IP address and time of request)
            to deliver pages and protect against abuse. I do not use those logs to identify visitors.
          </p>

          <h2>Links to other sites</h2>
          <p>
            Links to Substack, Medium, YouTube, LinkedIn and other platforms take you to services with their own privacy
            rules. Nothing from those services is embedded in this site.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask to see, correct or delete what I hold about you, or object to its use, by writing to{" "}
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>. You can also complain to the Spanish data
            protection authority, the{" "}
            <TextLink href="https://www.aepd.es">Agencia Espa&ntilde;ola de Protecci&oacute;n de Datos</TextLink>.
          </p>

          <p className="text-sm text-muted">Last updated: December 2026.</p>
        </div>
      </Section>
    </>
  );
}
