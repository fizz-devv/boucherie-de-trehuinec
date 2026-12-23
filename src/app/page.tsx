import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      {/* Bloc 1 : Hero éditorial */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-20">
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
          </div>

          <div className="md:col-span-6">
            <div className="overflow-hidden border border-line bg-ink">
              <Image
                src="/images/limousin-beef.jpg"
                alt="Côte de bœuf de race limousine préparée sur billot en chêne"
                width={1200}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-right text-xs uppercase tracking-[0.14em] text-leather">
              Viande bovine limousine Label Rouge · Découpe artisanale
            </p>
          </div>
        </div>
      </section>

      {/* Bloc 2 : Trois repères */}
      <section className="border-y border-line bg-cream">
        <div className="mx-auto grid max-w-6xl divide-y divide-line px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-10 md:pr-8">
            <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
              01 · Boucherie
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
              Limousin Label Rouge
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              Bœuf local de race limousine exclusivement, complété par notre
              sélection de veau, agneau, volaille et porc à la découpe.
            </p>
          </div>

          <div className="py-10 md:px-8">
            <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
              02 · Maison
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
              Charcuterie &amp; traiteur
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              Pâté de campagne breton, boudins, rôtisserie, paëlla et plats
              cuisinés maison. Menus livrés dès 10 personnes.
            </p>
          </div>

          <div className="py-10 md:pl-8">
            <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">
              03 · Maison fondée en {BUSINESS.foundedYear}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
              {BUSINESS.owners}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              Formés en boucherie dès 1992, les deux frères vous conseillent au
              comptoir à Plescop, à dix minutes de Vannes.
            </p>
          </div>
        </div>
      </section>

      {/* Bloc 3 : Bandeau d'accès rapide */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
        <div className="flex flex-col justify-between gap-8 border border-line bg-parchment p-7 sm:p-10 md:flex-row md:items-center">
          <div className="space-y-3">
            <p className="flex items-center gap-2 text-sm text-ink/85">
              <Clock className="h-4 w-4 text-bordeaux" aria-hidden="true" />
              <span>
                <strong>Mar – Sam :</strong> 07h30–13h00 · 15h00–19h30
                <span className="text-ink/55"> (fermé lun. et dim.)</span>
              </span>
            </p>
            <p className="flex items-center gap-2 text-sm text-ink/85">
              <MapPin className="h-4 w-4 text-bordeaux" aria-hidden="true" />
              <span>{BUSINESS.fullAddress}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:bg-bordeaux hover:border-bordeaux"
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
