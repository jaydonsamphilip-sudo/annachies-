import { DISHES, SECTION_IDS } from '@/constants';

export default function Menu() {
  return (
    <section
      id={SECTION_IDS.menu}
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:py-36"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
          Menu highlights
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-cream sm:text-5xl md:text-6xl">
          Dishes worth the trip
        </h2>
      </div>

      <ul className="mt-14 grid gap-px overflow-hidden border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-3">
        {DISHES.map((dish, i) => (
          <li
            key={dish}
            className="spotlight bento group flex items-baseline justify-between bg-forest-900 px-6 py-7 transition-colors duration-300 hover:bg-forest-700 md:py-9"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-sm text-amber-brand/70">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-serif text-xl text-cream transition-colors group-hover:text-amber-brand md:text-2xl">
                {dish}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm font-light text-cream-dim">
        Ask in the restaurant for today's full menu and specials.
      </p>
    </section>
  );
}
