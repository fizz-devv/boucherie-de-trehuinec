"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/site-data";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/boucherie-traiteur", label: "Boucherie & Traiteur" },
  { href: "/contact", label: "Contact & Horaires" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-parchment/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Boucherie de Tréhuinec
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-leather">
            Plescop · Depuis {BUSINESS.foundedYear}
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors ${
                  isActive
                    ? "border-b border-bordeaux pb-1 font-medium text-bordeaux"
                    : "text-ink/75 hover:text-bordeaux"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={BUSINESS.phoneHref}
          className="hidden items-center gap-2 border border-bordeaux bg-bordeaux px-4 py-2 text-sm font-medium text-parchment transition-colors hover:bg-bordeaux-dark md:inline-flex"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{BUSINESS.phoneDisplay}</span>
        </a>
      </div>

      {/* Navigation mobile compacte */}
      <nav
        aria-label="Navigation mobile"
        className="flex items-center justify-around border-t border-line/70 px-3 py-2.5 md:hidden"
      >
        {NAV_LINKS.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs font-medium tracking-wide ${
                isActive ? "text-bordeaux underline underline-offset-4" : "text-ink/75"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
