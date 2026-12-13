import { SECTION_IDS } from '@/constants';

export default function About() {
  return (
    <section
      id={SECTION_IDS.about}
      className="scroll-mt-20 border-y border-cream/10 bg-forest-900"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
            About
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-cream sm:text-5xl md:text-6xl">
            Annachies
          </h2>
          <p className="mt-4 font-tamil text-lg text-amber-brand">
            அண்ணாச்சீஸ் உணவகம்
          </p>
          <div className="mt-8 space-y-6 text-base font-light leading-relaxed text-cream-soft md:text-lg">
            <p>
              Annachies is a restaurant in Karunya Nagar, Tamil Nadu, serving
              biriyani, tandoori, noodles, and parotta dishes alongside
              south Indian favourites.
            </p>
            <p>
              Whether you're sitting down with family, picking up a takeaway,
              or ordering in, we keep it simple: good food, good moments,
              together.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
