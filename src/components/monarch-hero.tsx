import { heroMetrics, monarchImages } from "@/components/monarch-data";

export function MonarchHero() {
  return (
    <section
      className="relative overflow-hidden border-b border-border-subtle/60 pt-14 pb-20 lg:pt-20 lg:pb-24"
      id="home"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-gold/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden"
      >
        <img
          alt="Modern dark architectural structure with warm gold lighting"
          className="h-full w-full object-cover object-center opacity-90"
          src={monarchImages.heroArch}
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 28%, rgba(0, 0, 0, 0.95) 60%, rgb(0, 0, 0) 100%), linear-gradient(to top, transparent 0%, rgb(0, 0, 0) 28%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 28%, rgba(0, 0, 0, 0.95) 60%, rgb(0, 0, 0) 100%), linear-gradient(to top, transparent 0%, rgb(0, 0, 0) 28%)",
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
            transform: "scale(1.12)",
            transformOrigin: "75% center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/40" />
        <svg
          aria-hidden="true"
          className="absolute -left-16 top-1/2 h-[130%] w-auto -translate-y-1/2 opacity-35"
          fill="none"
          viewBox="0 0 600 800"
        >
          <path
            d="M 480 20 C 180 180, 120 520, 420 780"
            stroke="url(#heroGoldArc)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="heroGoldArc" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#E2C275" stopOpacity="0" />
              <stop offset="45%" stopColor="#E2C275" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#B8933A" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-400">
            Strategy <span className="mx-1.5 text-gold">•</span> Technology{" "}
            <span className="mx-1.5 text-gold">•</span> Growth
          </p>
          <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-zinc-100 sm:text-5xl lg:text-[3.5rem]">
            Consulting for
            <br />
            <span className="text-gold-gradient">Ambitious Businesses</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
            We help companies solve complex challenges, modernize operations, and build scalable,
            future-ready businesses.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              className="btn-gold-gradient inline-flex items-center gap-2.5 rounded px-6 py-3 text-sm font-medium text-obsidian shadow-lg shadow-gold/10 transition-transform hover:-translate-y-0.5"
              href="#contact"
            >
              <span>Book a Consultation</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              className="inline-flex items-center justify-center rounded border border-gold/30 bg-charcoal/70 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-gold/60 hover:text-gold-light"
              href="#services"
            >
              Our Services
            </a>
          </div>
          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-border-subtle/80 pt-8">
            {heroMetrics.map((metric) => (
              <div data-purpose="metric-item" key={metric.label}>
                <p className="font-serif text-2xl font-medium text-gold-light sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
