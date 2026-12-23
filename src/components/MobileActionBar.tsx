import { MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/site-data";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-ink/15 bg-ink pb-[env(safe-area-inset-bottom)] text-parchment shadow-lg md:hidden"
      role="region"
      aria-label="Actions rapides"
    >
      <a
        href={BUSINESS.phoneHref}
        className="flex items-center justify-center gap-2 border-r border-parchment/20 bg-bordeaux px-4 py-3.5 text-sm font-medium text-parchment active:bg-bordeaux-dark"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span>Appeler</span>
      </a>
      <a
        href={BUSINESS.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-ink px-4 py-3.5 text-sm font-medium text-parchment active:bg-ink/90"
      >
        <MapPin className="h-4 w-4" aria-hidden="true" />
        <span>Itinéraire</span>
      </a>
    </div>
  );
}
