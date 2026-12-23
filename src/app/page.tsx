import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      {/* Bloc 1 : Hero éditorial */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-bordeaux">
              Boucherie-charcuterie &amp; traiteur · Plescop
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Le goût franc de la viande limousine, préparée à la découpe.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75">
              Installés au centre commercial Les Trois Soleils depuis{" "}
              {BUSINESS.foundedYear}, {BUSINESS.owners} perpétuent un
              savoir-faire artisanal autour du bœuf Limousin Label Rouge, de la
              charcuterie et du traiteur maison.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 bg-bordeaux px-5 py-3 text-sm font-medium text-parchment transition-colors hover:bg-bordeaux-dark"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Appeler · {BUSINESS.phoneDisplay}</span>
              </a>
              <Link
                href="/boucherie-traiteur"
                className="inline-flex items-center gap-2 border border-ink/25 bg-transparent px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-bordeaux hover:text-bordeaux"
              >
                <span>Découvrir nos rayons</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs uppercase tracking-[0.14em] text-leather">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Star className="h-3.5 w-3.5 fill-bordeaux text-bordeaux" aria-hidden="true" />
                {BUSINESS.ratingDisplay} · {BUSINESS.reviewCount} avis
              </span>
              <span>Membre Bouch&amp;Breizh</span>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="overflow-hidden border border-line bg-ink">
              <Image
                src="/images/limousin-beef.jpg"
                alt="Côte de bœuf limousine préparée sur billot en chêne"
                width={1152}
                height={864}
                priority
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-right text-xs uppercase tracking-[0.14em] text-leather">
              Viande bovine limousine Label Rouge · Découpe artisanale
            </p>
          </div>
        </div>
      </section>

      {/* Bloc 2 : Les frères Nio & trois repères */}
      <section className="border-y border-line bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 md:grid-cols-12 md:gap-12 md:py-16">
          <div className="md:col-span-6">
            <div className="overflow-hidden border border-line bg-ink">
              <Image
                src="/images/freres-nio.jpg"
                alt="Ludovic et Gérald Nio, artisans bouchers de la Boucherie de Tréhuinec à Plescop"
                width={1600}
                height={1166}
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
            <p className="mt-2.5 text-xs uppercase tracking-[0.14em] text-leather">
              Ludovic &amp; Gérald Nio · Artisans bouchers depuis {BUSINESS.foundedYear}
            </p>
          </div>

          <div className="divide-y divide-line md:col-span-6">
            <div className="pb-6">
              <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
                01 · Boucherie
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-[1.75rem]">
                Limousin Label Rouge
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Bœuf local de race limousine exclusivement, complété par notre
                sélection de veau, agneau, volaille et porc à la découpe.
              </p>
            </div>

            <div className="py-6">
              <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
                02 · Maison
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-[1.75rem]">
                Charcuterie &amp; traiteur
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Pâté de campagne breton, boudins, rôtisserie, paëlla et plats
                cuisinés maison. Menus livrés dès 10 personnes.
              </p>
            </div>

            <div className="pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
                03 · Savoir-faire
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-[1.75rem]">
                Formés dès {BUSINESS.trainedYear}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Les deux frères se sont formés chez Pierre Le Dru avant de
                reprendre la maison. Conseils de découpe et de cuisson au
                comptoir, à dix minutes de Vannes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 3 : L'étal & accès rapide */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
        <div className="overflow-hidden border border-line bg-ink">
          <Image
            src="/images/etal-boutique.jpg"
            alt="L'étal réfrigéré de la Boucherie de Tréhuinec au centre commercial Les Trois Soleils à Plescop"
            width={1600}
            height={851}
            className="aspect-[16/9] w-full object-cover object-[50%_46%] sm:aspect-[21/9]"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 border border-t-0 border-line bg-parchment p-6 sm:p-8 md:flex-row md:items-center">
          <div className="space-y-2.5">
            <p className="flex items-center gap-2 text-sm text-ink/85">
              <Clock className="h-4 w-4 shrink-0 text-bordeaux" aria-hidden="true" />
              <span>
                <strong>Mar – Sam :</strong> 07h30–13h00 · 15h00–19h30
                <span className="text-ink/55"> (fermé lun. et dim.)</span>
              </span>
            </p>
            <p className="flex items-center gap-2 text-sm text-ink/85">
              <MapPin className="h-4 w-4 shrink-0 text-bordeaux" aria-hidden="true" />
              <span>
                {BUSINESS.fullAddress} · Parking {BUSINESS.parkingSpots}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:border-bordeaux hover:bg-bordeaux"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Itinéraire Google Maps</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-bordeaux hover:text-bordeaux"
            >
              <span>Contact &amp; horaires</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
