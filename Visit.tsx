import { MapPin, Phone, IndianRupee, UtensilsCrossed, ExternalLink } from 'lucide-react';
import { RESTAURANT, SECTION_IDS } from '@/constants';

export default function Visit() {
  return (
    <section
      id={SECTION_IDS.visit}
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:py-36"
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
            Visit
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-cream sm:text-5xl md:text-6xl">
            Come by, call ahead, or order in
          </h2>
          <p className="mt-6 max-w-md text-base font-light leading-relaxed text-cream-soft">
            Find us in Karunya Nagar — we'd love to have you at the table.
          </p>
        </div>

        <dl className="space-y-8">
          <div className="flex gap-4">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber-brand" strokeWidth={1.5} />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-cream-dim">
                Address
              </dt>
              <dd className="mt-2 text-cream">{RESTAURANT.address}</dd>
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-amber-brand underline-offset-4 transition-colors hover:text-cream"
              >
                Get directions
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>

          <div className="flex gap-4">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-amber-brand" strokeWidth={1.5} />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-cream-dim">
                Phone
              </dt>
              <dd className="mt-2">
                <a
                  href={RESTAURANT.phoneHref}
                  className="text-cream underline-offset-4 transition-colors hover:text-amber-brand hover:underline"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </dd>
            </div>
          </div>

          <div className="flex gap-4">
            <IndianRupee className="mt-1 h-5 w-5 shrink-0 text-amber-brand" strokeWidth={1.5} />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-cream-dim">
                Price indication
              </dt>
              <dd className="mt-2 text-cream">{RESTAURANT.priceRange}</dd>
            </div>
          </div>

          <div className="flex gap-4">
            <UtensilsCrossed className="mt-1 h-5 w-5 shrink-0 text-amber-brand" strokeWidth={1.5} />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.25em] text-cream-dim">
                Services
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {RESTAURANT.services.map((s) => (
                  <span
                    key={s}
                    className="border border-cream/20 px-3 py-1 text-sm text-cream-soft"
                  >
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}
