import { Link } from "@tanstack/react-router";
import { monarchImages } from "@/components/monarch-data";
import { heroPillars, marginStages } from "@/components/monarch-igaming-data";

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
          className="h-full w-full object-cover object-center opacity-40"
          src={monarchImages.heroArch}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/90 to-[#09090B]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              iGaming · Regulation · Growth · AI · Systems
            </p>
            <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-zinc-100 sm:text-5xl lg:text-[3.25rem]">
              iGaming Consultancy for{" "}
              <span className="text-gold-gradient">Operators, Investors &amp; Growth Teams</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              The Monarch Advisors is an independent iGaming advisory delivering strategy,
              operations, product, data, and regulatory intelligence—vendor-neutral counsel across
              UKGC, Ontario AGCO, and Brazil SPA/MF to build, scale, and increase enterprise value
              with 0% supplier kickbacks.
            </p>
            <p className="mt-4 text-xs tracking-wide text-zinc-400">
              Sovereign Architecture <span className="mx-1 text-gold">·</span> Zero Vendor Kickbacks{" "}
              <span className="mx-1 text-gold">·</span> 12+ Years C-Level Execution{" "}
              <span className="mx-1 text-gold">·</span> Bilateral NDA Governance
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                className="btn-gold-gradient inline-flex items-center gap-2.5 rounded px-6 py-3 text-sm font-medium text-obsidian shadow-lg shadow-gold/10 transition-transform hover:-translate-y-0.5"
                to="/contact"
              >
                <span>Book Strategy Call</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="inline-flex items-center justify-center rounded border border-gold/30 bg-charcoal/80 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-gold/60 hover:text-gold-light"
                to="/services"
              >
                Explore Solutions
              </Link>
            </div>
          </div>

          {/* Right Column: Audited Margin Architecture */}
          <div className="rounded-lg border border-white/10 bg-[#111114]/95 p-6 backdrop-blur-sm lg:col-span-6 lg:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  Audited Margin Architecture
                </p>
                <h2 className="mt-1 font-serif text-xl font-medium text-zinc-100">
                  GGR-to-EBITDA Margin Retention Path
                </h2>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">
                  Audited Ceiling
                </p>
                <p className="font-serif text-2xl font-medium text-gold-light">10x–12x</p>
                <p className="text-[11px] text-zinc-500">Target EV/EBITDA (vs. 6x turnkey)</p>
              </div>
            </div>

            {/* Retention Bars */}
            <div className="mt-5 space-y-3">
              {marginStages.map((item) => (
                <div className="space-y-1" key={item.stage}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-200">{item.stage}</span>
                    <span className="font-serif font-medium text-gold-light">{item.metric}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#B8933A] to-[#E2C275]"
                      style={{ width: item.width }}
                    />
                  </div>
                  <p className="text-[11px] text-zinc-400">{item.context}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-zinc-400">
              <span>Monarch Audit Corpus · Verified Dec 2026</span>
              <Link className="font-medium text-gold-light hover:underline" to="/work">
                % Retained Net Yield · Formulas →
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Bottom Pillar Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-border-subtle/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {heroPillars.map((pillar) => (
            <Link
              className="group rounded border border-white/10 bg-[#111114]/80 p-4 transition-colors hover:border-gold/40"
              key={pillar.title}
              to={pillar.to}
            >
              <p className="font-serif text-base font-medium text-gold-light group-hover:text-gold">
                {pillar.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{pillar.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
