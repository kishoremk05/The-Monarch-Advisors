import { industryCards, industryFeatured } from "@/components/monarch-data";

export function MonarchIndustries() {
  return (
    <section
      className="relative overflow-hidden border-b border-border-subtle/60 bg-obsidian py-20 lg:py-24"
      id="industries"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-gold/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden"
      >
        <svg
          aria-hidden="true"
          className="absolute -right-16 top-1/2 h-[130%] w-auto -translate-y-1/2 opacity-40"
          fill="none"
          viewBox="0 0 600 800"
        >
          <path
            d="M 120 20 C 420 180, 480 520, 180 780"
            stroke="rgba(212,175,55,0.22)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              Industries
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-zinc-100 sm:text-4xl lg:text-[2.75rem]">
              Expertise Across <span className="text-gold-gradient">Key Industries</span>
            </h2>
          </div>
          <div className="flex flex-col items-start lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
              Practical, industry-focused solutions that create measurable business impact.
            </p>
            <div className="mt-6">
              <a
                className="inline-flex items-center gap-2.5 rounded border border-gold/30 bg-charcoal/70 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-gold/60 hover:text-gold-light"
                href="#contact"
              >
                <span>Explore Sector Capabilities</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Featured Card 01 */}
          <a
            className="group relative flex min-h-[320px] items-end justify-between gap-4 overflow-hidden rounded-lg border border-white/10 bg-[#111114] p-6 transition-all duration-300 hover:border-[#D4AF37]/40 lg:col-span-5 lg:min-h-[460px]"
            href="#contact"
          >
            <img
              alt={industryFeatured.title}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-100 transition-transform duration-500 group-hover:scale-105"
              src={industryFeatured.image}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/20 to-transparent"
            />
            <div className="relative z-10 flex flex-col">
              <span className="font-serif text-xl font-normal tracking-tight text-gold/70 transition-colors group-hover:text-gold-light">
                {industryFeatured.number}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-zinc-100 transition-colors group-hover:text-gold-light">
                {industryFeatured.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
                {industryFeatured.description}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="relative z-10 mb-1 shrink-0 text-lg text-gold/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold-light"
            >
              →
            </span>
          </a>

          {/* Secondary 2x2 Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {industryCards.map((card) => (
              <a
                className="group relative flex min-h-[220px] items-end justify-between gap-4 overflow-hidden rounded-lg border border-white/10 bg-[#111114] p-5 transition-all duration-300 hover:border-[#D4AF37]/40"
                href="#contact"
                key={card.number}
              >
                <img
                  alt={card.title}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-100 transition-transform duration-500 group-hover:scale-105"
                  src={card.image}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/20 to-transparent"
                />
                <div className="relative z-10 flex flex-col">
                  <span className="font-serif text-lg font-normal tracking-tight text-gold/70 transition-colors group-hover:text-gold-light">
                    {card.number}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-medium text-zinc-100 transition-colors group-hover:text-gold-light">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{card.description}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="relative z-10 mb-1 shrink-0 text-base text-gold/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold-light"
                >
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
