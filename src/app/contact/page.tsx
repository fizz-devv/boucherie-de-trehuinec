import type { Metadata } from "next";
import Image from "next/image";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { BUSINESS, OPENING_HOURS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact & Horaires",
  description:
    "Adresse, téléphone, itinéraire Google Maps et horaires d'ouverture de la Boucherie de Tréhuinec au centre commercial Les Trois Soleils à Plescop.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">
      <header className="max-w-2xl border-b border-line pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-bordeaux">
          Nous trouver
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Contact &amp; horaires
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink/75">
          Au centre commercial Les Trois Soleils à Plescop, parking de{" "}
          {BUSINESS.parkingSpots} sur place, à dix minutes du centre de Vannes.
        </p>
      </header>

      {/* Bloc 1 : Coordonnées & Horaires */}
      <section className="grid gap-10 py-12 md:grid-cols-12">
        <div className="space-y-6 md:col-span-6">
          <div className="border border-line bg-cream p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Coordonnées
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-leather">
                  Téléphone
                </dt>
                <dd className="mt-1">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-bordeaux hover:underline"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-leather">
                  Adresse
                </dt>
                <dd className="mt-1 flex items-start gap-2 text-ink/85">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-bordeaux"
                    aria-hidden="true"
                  />
                  <span>
                    {BUSINESS.addressLine1}
                    <br />
                    {BUSINESS.addressLine2}
                    <br />
                    {BUSINESS.postalCode} {BUSINESS.city}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-leather">
                  Réseaux
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink underline underline-offset-4 hover:text-bordeaux"
                  >
                    <span>Page Facebook</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS.bouchBreizhUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink underline underline-offset-4 hover:text-bordeaux"
                  >
                    <span>Fiche Bouch&amp;Breizh</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 bg-bordeaux px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:bg-bordeaux-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Appeler</span>
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:border-bordeaux hover:bg-bordeaux"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Ouvrir dans Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="border border-line bg-parchment p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-ink">
              <Clock className="h-5 w-5 text-bordeaux" aria-hidden="true" />
              <span>Horaires d&apos;ouverture</span>
            </h2>
            <ul className="mt-5 divide-y divide-line text-sm">
              {OPENING_HOURS.map((row) => (
                <li
                  key={row.day}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <span className="font-medium text-ink">{row.day}</span>
                  <span
                    className={
                      row.closed ? "italic text-ink/50" : "text-ink/85"
                    }
                  >
                    {row.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bloc 2 : La boutique & commandes traiteur */}
      <section className="border-t border-line pt-10">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="overflow-hidden border border-line bg-ink">
              <Image
                src="/images/etal-boutique.jpg"
                alt="Comptoir de la Boucherie de Tréhuinec à Plescop"
                width={1600}
                height={851}
                className="aspect-[16/9] w-full object-cover object-[50%_46%]"
              />
            </div>
          </div>
          <div className="md:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Commandes &amp; demandes traiteur
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
              Pour réserver une pièce à la découpe ou préparer un repas traiteur
              (à partir de 10 personnes), appelez directement la boutique au{" "}
              <a
                href={BUSINESS.phoneHref}
                className="font-medium text-bordeaux underline underline-offset-2"
              >
                {BUSINESS.phoneDisplay}
              </a>{" "}
              ou passez au comptoir aux horaires d&apos;ouverture.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
