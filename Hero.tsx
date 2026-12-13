import { RESTAURANT, SECTION_IDS, scrollToSection } from '@/constants';

const POSTER =
  'https://images.pexels.com/photos/32647381/pexels-photo-32647381.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Hero() {
  return (
    <section id={SECTION_IDS.hero} className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/hero-video.mp4"
        poster={POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-forest-950/40 dark:from-forest-950/95 dark:via-forest-950/30 dark:to-forest-950/60"
      />

      <div className="absolute right-4 top-24 z-10 md:right-8 md:top-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-forest-950/40 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-cream shadow-[0_1px_0_rgb(255_255_255/0.08)_inset] backdrop-blur-xl backdrop-saturate-150">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-brand" />
          Karunya Nagar
        </span>
      </div>

      <div className="relative flex h-full items-end">
        <div className="mx-auto w-full max-w-6xl px-6 pb-20 md:pb-28">
          <h1 className="font-serif text-6xl font-medium leading-none tracking-[0.08em] text-cream sm:text-7xl md:text-8xl">
            ANNACHIES
          </h1>
          <p className="mt-3 font-tamil text-lg text-amber-brand md:text-2xl">
            {RESTAURANT.tamilName}
          </p>
          <p className="mt-4 max-w-md text-base font-light leading-relaxed text-cream-soft md:text-lg">
            {RESTAURANT.tagline}
          </p>
          <button
            onClick={() => scrollToSection(SECTION_IDS.menu)}
            className="btn-glow btn-magnetic group mt-10 inline-flex items-center gap-3 border border-amber-brand/70 px-8 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-amber-brand transition-all duration-300 hover:bg-amber-brand hover:text-forest-950"
          >
            Enter Annachies
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
