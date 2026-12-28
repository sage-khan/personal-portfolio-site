"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

const EN = [
  { href: "/about/", label: "About" },
  { href: "/work-with-me/", label: "Services" },
  { href: "/training/", label: "Training" },
  { href: "/research/", label: "Research" },
  { href: "/writing/", label: "Writing" },
  { href: "/podcast/", label: "Podcast" },
  { href: "/contact/", label: "Contact" },
];

const ES = [
  { href: "/es/servicios/", label: "Servicios" },
  { href: "/es/infraestructura-propia/", label: "Infraestructura propia" },
  { href: "/es/contacto/", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const spanish = pathname.startsWith("/es");
  const items = spanish ? ES : EN;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ground/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href={spanish ? "/es/" : "/"} className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/images/brand/horse-light.png")} alt="" width={40} height={30} className="h-8 w-auto" />
          <span className="display text-xl tracking-wide">Sage Khan</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 text-sm font-medium lg:flex">
          {items.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-3 py-2 transition-colors ${
                isActive(l.href) ? "text-line" : "text-white/85 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={spanish ? "/" : "/es/"}
            className="rounded-md px-2 py-2 text-xs font-semibold text-white/70 hover:text-white"
            lang={spanish ? "en" : "es"}
          >
            {spanish ? "EN" : "ES"}
          </Link>
          <ThemeToggle />
          <a
            href={site.calendly}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-line px-4 py-2 text-sm font-semibold text-caption transition-colors hover:bg-white"
          >
            {spanish ? "Reservar llamada" : "Book a call"}
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 hover:bg-white/10"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Main" className="flex flex-col gap-1 border-t border-white/10 px-5 py-3 lg:hidden">
          {items.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-md px-3 py-2 ${isActive(l.href) ? "text-line" : "text-white/90"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href={spanish ? "/" : "/es/"} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-white/70">
            {spanish ? "English" : "Espa\u00f1ol"}
          </Link>
          <a
            href={site.calendly}
            target="_blank"
            rel="noreferrer"
            className="mt-2 rounded-md bg-line px-4 py-2 text-center font-semibold text-caption"
          >
            {spanish ? "Reservar llamada" : "Book a call"}
          </a>
        </nav>
      )}
    </header>
  );
}
