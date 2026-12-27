import { iconPaths } from "@/data/icons";
import { social, type SocialItem } from "@/data/site";

export function BrandIcon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  const d = iconPaths[name];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
      <path d={d} />
    </svg>
  );
}

const tones = {
  light: "text-white/80 hover:text-line hover:bg-white/10",
  default: "text-muted hover:text-accent hover:bg-soft",
};

/** A row of platform marks, each a link with its name as the accessible label. */
export function SocialIcons({
  items = social,
  tone = "light",
  size = 20,
  className = "",
}: {
  items?: readonly SocialItem[];
  tone?: keyof typeof tones;
  size?: number;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap items-center gap-1 ${className}`} aria-label="Elsewhere">
      {items.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            title={s.label}
            className={`inline-flex rounded-md p-2 transition-colors ${tones[tone]}`}
          >
            <BrandIcon name={s.key} size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A platform button: the mark plus one word. */
export function PlatformButton({
  icon,
  href,
  children,
  tone = "light",
}: {
  icon: string;
  href: string;
  children: React.ReactNode;
  tone?: "light" | "default";
}) {
  const cls =
    tone === "light"
      ? "border-white/40 text-white hover:border-line hover:text-line"
      : "border-panel-border bg-panel text-foreground hover:border-accent hover:text-accent";
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded-md border px-4 py-3 text-sm font-semibold transition-colors ${cls}`}
    >
      <BrandIcon name={icon} size={18} />
      {children}
    </a>
  );
}
