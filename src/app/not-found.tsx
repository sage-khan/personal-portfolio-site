import { CtaBand, PageHeader, Section, TextLink } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader kicker="404" title="This page is not here" intro={<p>It may have moved when the site was rebuilt.</p>} />
      <Section>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <TextLink href="/">Home</TextLink>
          </li>
          <li>
            <TextLink href="/work-with-me/">Work with me</TextLink>
          </li>
          <li>
            <TextLink href="/writing/">Writing</TextLink>
          </li>
          <li>
            <TextLink href="/contact/">Contact</TextLink>
          </li>
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
