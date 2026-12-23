import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-parchment/90 pb-20 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-semibold text-parchment">
            {BUSINESS.name}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-parchment/70">
            Boucherie-charcuterie artisanale et traiteur maison dirigée par{" "}
            {BUSINESS.owners}.
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-xs uppercase tracking-[0.18em] text-parchment/60">
            Adresse & contact
          </p>
          <p className="flex items-start gap-2 text-parchment/85">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cream/80" aria-hidden="true" />
            <span>{BUSINESS.fullAddress}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-cream/80" aria-hidden="true" />
            <a
              href={BUSINESS.phoneHref}
              className="text-parchment transition-colors hover:text-cream"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="text-xs uppercase tracking-[0.18em] text-parchment/60">
            Navigation
          </p>
          <ul className="space-y-1.5 text-parchment/80">
            <li>
              <Link href="/" className="hover:text-parchment">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/boucherie-traiteur" className="hover:text-parchment">
                Boucherie & Traiteur
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-parchment">
                Contact & Horaires
              </Link>
            </li>
            <li>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-parchment"
              >
                Itinéraire Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-parchment/15 px-5 py-4 text-center text-xs text-parchment/55">
        {BUSINESS.name} · {BUSINESS.legalName} · SIRET {BUSINESS.siret}
      </div>
    </footer>
  );
}
