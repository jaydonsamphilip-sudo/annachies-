import { Phone, MapPin } from 'lucide-react';
import { RESTAURANT } from '@/constants';

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-forest-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center md:flex-row md:justify-between md:text-left">
        <span className="font-serif text-xl tracking-[0.35em] text-cream">
          ANNACHIES
        </span>
        <div className="flex flex-col gap-3 text-sm font-light text-cream-dim sm:flex-row sm:gap-8">
          <a
            href={RESTAURANT.phoneHref}
            className="inline-flex items-center justify-center gap-2 transition-colors hover:text-amber-brand"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
            {RESTAURANT.phoneDisplay}
          </a>
          <a
            href={RESTAURANT.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 transition-colors hover:text-amber-brand"
          >
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
            Directions
          </a>
        </div>
      </div>
    </footer>
  );
}
