import Link from "next/link";
import { Check } from "lucide-react";
import { formatPrice, type Package } from "@/data/packages";
import { mailto, site } from "@/data/site";
import { ButtonLink } from "@/components/ui";

function priceLine(p: Package) {
  if (site.showPrices && p.from) return `${formatPrice(p.from)}, excl. VAT`;
  if (p.ask === "proposal") return "Priced in a written proposal";
  return p.from ? "Fixed price, agreed before we start" : "Priced on request";
}

function action(p: Package) {
  if (p.ask === "book") return { href: site.calendly, label: "Book a call" };
  if (p.ask === "proposal") return { href: mailto(`Proposal request: ${p.title}`), label: "Request a proposal" };
  return { href: mailto(`Enquiry: ${p.title}`), label: "Ask about this" };
}

export default function PackageCard({ p, compact = false, hideDetails = false }: { p: Package; compact?: boolean; hideDetails?: boolean }) {
  const a = action(p);
  return (
    <article className="flex h-full flex-col rounded-lg border border-panel-border bg-panel p-6">
      <h3 className="text-lg font-bold leading-snug">{p.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{p.forWho}</p>
      {!compact && (
        <ul className="mt-4 space-y-2 text-sm">
          {p.includes.map((i) => (
            <li key={i} className="flex gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <span>{i}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-5">
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
          <dt className="font-semibold">Length</dt>
          <dd className="text-muted">{p.length}</dd>
          <dt className="font-semibold">Price</dt>
          <dd className="text-muted">{priceLine(p)}</dd>
        </dl>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <ButtonLink href={a.href}>{a.label}</ButtonLink>
          {p.page && !hideDetails && (
            <Link href={p.page + "/"} className="text-sm font-semibold text-accent hover:underline">
              Details
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
