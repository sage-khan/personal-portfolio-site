import { notFound } from "next/navigation";
import { CalendarDays, Check, MonitorPlay, Tag as PriceIcon } from "lucide-react";
import { ActionCard, ButtonLink, Card, CtaBand, GroundButton, PageHeader, Section } from "@/components/ui";
import { kinds, training, trainingPrice } from "@/data/training";
import { mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return training.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const t = training.find((x) => x.id === id);
  if (!t) return {};
  return pageMeta({
    title: t.title,
    description: `${t.audience} ${t.outcomes.join(". ")}.`,
    path: `/training/${t.id}/`,
    og: "training",
  });
}

export default async function Course({ params }: Props) {
  const { id } = await params;
  const t = training.find((x) => x.id === id);
  if (!t) notFound();
  const enquire = mailto(`Training: ${t.title}`);
  return (
    <>
      <PageHeader kicker={kinds.find((k) => k.id === t.kind)!.title} title={t.title} intro={<p>{t.audience}</p>}>
        <GroundButton href={enquire}>Enquire</GroundButton>
        <ButtonLink href={site.calendly} tone="ghost-light">
          Book a call
        </ButtonLink>
      </PageHeader>

      <Section kicker="Outcomes" title="What You Take Home">
        <ul className="grid gap-6 md:grid-cols-3">
          {t.outcomes.map((o) => (
            <li key={o}>
              <Card className="flex h-full gap-3">
                <Check size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                <span className="leading-relaxed">{o}</span>
              </Card>
            </li>
          ))}
        </ul>
        {t.note && <p className="mt-6 max-w-3xl text-sm text-muted">{t.note}</p>}
      </Section>

      <Section tint kicker="Details" title="The Course">
        <div className="grid gap-6 md:grid-cols-3">
          <ActionCard icon={CalendarDays} title="Length">
            {t.editions.join("; ")}
          </ActionCard>
          <ActionCard icon={MonitorPlay} title="Format">
            {t.delivery}
          </ActionCard>
          <ActionCard icon={PriceIcon} title="Price">
            {trainingPrice(t)}
          </ActionCard>
        </div>
        <p className="mt-8">
          <ButtonLink href="/training/" tone="secondary">
            All training
          </ButtonLink>
        </p>
      </Section>

      <CtaBand />
    </>
  );
}
