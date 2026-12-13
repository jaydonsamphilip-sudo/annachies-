import { SECTION_IDS, scrollToSection } from '@/constants';

const IMAGE =
  'https://images.pexels.com/photos/16020573/pexels-photo-16020573.jpeg?auto=compress&cs=tinysrgb&w=1920';

const LINKS = [
  { label: 'View the menu', id: SECTION_IDS.menu },
  { label: 'About us', id: SECTION_IDS.about },
  { label: 'Plan your visit', id: SECTION_IDS.visit },
];

export default function FeatureSection() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[85vh] min-h-[480px] md:h-screen">
        <img
          src={IMAGE}
          alt="Chicken biryani served on a brass plate with garnishes"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/50 to-transparent dark:from-forest-950/90 dark:via-forest-950/40"
        />
        <div className="relative flex h-full items-center">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta">
                From our kitchen
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-cream sm:text-5xl md:text-6xl">
                Rich, aromatic, made to be shared
              </h2>
              <p className="mt-4 text-base font-light leading-relaxed text-cream-soft md:text-lg">
                Slow-cooked biriyani, sizzling tandoori, fresh parottas — the
                dishes our guests keep coming back for.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                {LINKS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => scrollToSection(l.id)}
                    className="btn-glow btn-magnetic border border-cream/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-cream transition-all duration-300 hover:border-amber-brand hover:bg-amber-brand hover:text-forest-950"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
