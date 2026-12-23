import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import {
  BUSINESS,
  BUTCHERY_ITEMS,
  CHARCUTERIE_ITEMS,
  TRAITEUR_ITEMS,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Boucherie & Traiteur",
  description:
    "Viande bovine limousine Label Rouge, charcuterie artisanale, rôtisserie et service traiteur maison dès 10 personnes à Plescop.",
  alternates: {
    canonical: "/boucherie-traiteur",
  },
};

export default function BoucherieTraiteurPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">
      <header className="max-w-2xl border-b border-line pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-bordeaux">
          Nos rayons &amp; préparations
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Boucherie, charcuterie &amp; traiteur maison
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink/75">
          Des produits sélectionnés avec exigence et préparés sur place, du
          repas du quotidien aux événements sur mesure.
        </p>
      </header>

      {/* Bloc 1 : Boucherie */}
      <section className="border-b border-line py-12">
        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
              01
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              Boucherie
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Conseils de découpe et de cuisson directement au comptoir.
            </p>
            <div className="mt-5 overflow-hidden border border-line bg-ink">
              <Image
                src="/images/decoupe-boeuf.jpg"
                alt="Découpe artisanale d'une pièce de bœuf sur billot en bois"
                width={940}
                height={788}
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
          </div>
          <ul className="divide-y divide-line md:col-span-7 md:pt-7">
            {BUTCHERY_ITEMS.map((item) => (
              <li
                key={item.title}
                className="flex flex-col justify-between gap-2 py-5 first:pt-0 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/75">{item.detail}</p>
                </div>
                <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-leather">
                  {item.availability}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bloc 2 : Charcuterie & Rôtisserie */}
      <section className="border-b border-line py-12">
        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
              02
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              Charcuterie &amp; rôtisserie
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Recettes traditionnelles élaborées dans notre laboratoire.
            </p>
            <div className="mt-5 overflow-hidden border border-line bg-ink">
              <Image
                src="/images/charcuterie-artisanale.jpg"
                alt="Saucisson sec artisanal tranché sur planche en bois"
                width={1200}
                height={798}
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
          </div>
          <ul className="divide-y divide-line md:col-span-7 md:pt-7">
            {CHARCUTERIE_ITEMS.map((item) => (
              <li
                key={item.title}
                className="flex flex-col justify-between gap-2 py-5 first:pt-0 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/75">{item.detail}</p>
                </div>
                <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-leather">
                  {item.availability}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bloc 3 : Traiteur */}
      <section className="py-12">
        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
              03
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              Traiteur
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Pour vos événements familiaux ou professionnels à partir de 10
              personnes.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="overflow-hidden border border-line bg-ink">
                <Image
                  src="/images/traiteur-buffet.jpg"
                  alt="Plats chauds traiteur présentés pour réception"
                  width={1200}
                  height={1800}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden border border-line bg-ink">
                <Image
                  src="/images/traiteur-paella.jpg"
                  alt="Paëlla maison servie pour un événement"
                  width={1200}
                  height={2133}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="md:col-span-7 md:pt-7">
            <ul className="divide-y divide-line">
              {TRAITEUR_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col justify-between gap-2 py-5 first:pt-0 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink/75">{item.detail}</p>
                  </div>
                  <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-leather">
                    {item.availability}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3 border border-line bg-cream p-6">
              <p className="mr-auto text-sm text-ink/85">
                Pour composer votre menu ou demander un devis traiteur :
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 bg-bordeaux px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:bg-bordeaux-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center border border-ink/25 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-bordeaux hover:text-bordeaux"
              >
                Horaires &amp; accès
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
