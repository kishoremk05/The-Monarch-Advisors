import { Link } from "@tanstack/react-router";
import { EditableSection } from "@/admin/editable-section";
import { monarchImages } from "@/components/monarch-data";
import { heroPillars, marginStages } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";

const heroDefaults = {
  eyebrow: "iGaming · Regulation · Growth · AI · Systems",
  headlinePrefix: "iGaming Consultancy for",
  headlineAccent: "Operators, Investors & Growth Teams",
  description:
    "The Monarch Advisors is an independent iGaming advisory delivering strategy, operations, product, data, and regulatory intelligence—vendor-neutral counsel across UKGC, Ontario AGCO, and Brazil SPA/MF with 0% supplier kickbacks.",
  primaryCtaLabel: "Book Strategy Call",
  secondaryCtaLabel: "Explore Solutions",
  heroImageUrl: "",
};

export function MonarchHero() {
  const { data: heroCms, isVisible } = usePageSectionContent("/", "hero", heroDefaults);

  const bgSrc = heroCms.heroImageUrl
    ? optimizeCloudinaryUrl(heroCms.heroImageUrl)
    : monarchImages.heroArch;

  return (
    <EditableSection
      defaultContent={heroDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="hero"
      title="Hero Section"
    >
      <section
        className="relative overflow-hidden border-b border-border-subtle/60 pt-8 pb-14 lg:pt-10 lg:pb-16"
        id="home"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="Modern dark architectural structure with warm gold lighting"
            className="h-full w-full object-cover object-center opacity-70"
            src={bgSrc}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/70 to-[#09090B]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/55" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-gold sm:text-[11px] sm:tracking-[0.25em]">
                {heroCms.eyebrow}
              </p>
              <h1 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-zinc-100 sm:text-5xl lg:text-[3.1rem]">
                {heroCms.headlinePrefix}{" "}
                <span className="text-gold-gradient">{heroCms.headlineAccent}</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                {heroCms.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-zinc-300 sm:gap-x-3 sm:text-xs">
                <span>Sovereign Architecture</span>
                <span className="text-gold">·</span>
                <span>Zero Vendor Kickbacks</span>
                <span className="text-gold">·</span>
                <span>12+ Years C-Level Execution</span>
                <span className="text-gold">·</span>
                <span>Bilateral NDA</span>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  className="btn-gold-gradient inline-flex w-full items-center justify-center gap-2.5 rounded px-6 py-3 text-sm font-medium text-obsidian shadow-lg shadow-gold/10 transition-transform hover:-translate-y-0.5 sm:w-auto"
                  to="/contact"
                >
                  <span>{heroCms.primaryCtaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  className="inline-flex w-full items-center justify-center rounded border border-gold/30 bg-charcoal/80 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-gold/60 hover:text-gold-light sm:w-auto"
                  to="/services"
                >
                  {heroCms.secondaryCtaLabel}
                </Link>
              </div>
            </div>

            {/* Right Column: Audited Margin Architecture */}
            <div className="rounded-lg border border-white/10 bg-[#111114]/95 p-4 backdrop-blur-sm sm:p-6 lg:col-span-6 lg:p-7">
              <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:pb-5">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                    Audited Margin Architecture
                  </p>
                  <h2 className="mt-1 font-serif text-lg font-medium text-zinc-100 sm:text-xl">
                    GGR-to-EBITDA Margin Retention Path
                  </h2>
                </div>
                <div className="shrink-0 sm:text-right">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-400">
                    Audited Ceiling
                  </p>
                  <p className="font-serif text-xl font-medium tabular-nums text-gold-light sm:text-2xl">
                    10x–12x
                  </p>
                  <p className="text-[11px] text-zinc-500">Target EV/EBITDA (vs. 6x turnkey)</p>
                </div>
              </div>

              {/* 5-Stage Visual Retention Strip */}
              <div className="mt-4 grid grid-cols-5 gap-1.5 border-b border-white/10 pb-4 sm:mt-5 sm:gap-2 sm:pb-5">
                {marginStages.map((item) => (
                  <div className="flex min-w-0 flex-col justify-end" key={item.short}>
                    <div className="mb-1.5 flex h-10 items-end rounded bg-white/[0.03] p-1 sm:mb-2 sm:h-12">
                      <div
                        className="w-full rounded-sm bg-gradient-to-t from-[#B8933A] to-[#E2C275]"
                        style={{ height: item.width }}
                      />
                    </div>
                    <p className="font-serif text-xs font-medium tabular-nums text-gold-light sm:text-sm">
                      {item.metric}
                    </p>
                    <p className="truncate text-[9px] leading-tight text-zinc-400 sm:text-[10px]">
                      {item.short.replace(`${item.metric} `, "")}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mobile Stacked Stage List */}
              <div className="mt-4 divide-y divide-white/[0.06] sm:hidden">
                {marginStages.map((item) => (
                  <div className="py-2.5" key={item.stage}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-zinc-200">{item.stage}</span>
                      <span className="font-serif text-xs font-medium tabular-nums text-gold-light">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-zinc-400">{item.context}</p>
                  </div>
                ))}
              </div>

              {/* Desktop Aligned Stage / Metric / Context Table */}
              <div className="mt-4 hidden sm:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                      <th className="py-2 pr-3 font-medium">Stage</th>
                      <th className="w-16 py-2 px-2 text-right font-medium">Metric</th>
                      <th className="py-2 pl-4 font-medium">Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-xs">
                    {marginStages.map((item) => (
                      <tr className="align-top" key={item.stage}>
                        <td className="py-2.5 pr-3 font-medium text-zinc-200">{item.stage}</td>
                        <td className="py-2.5 px-2 text-right font-serif font-medium tabular-nums text-gold-light">
                          {item.metric}
                        </td>
                        <td className="py-2.5 pl-4 leading-snug text-zinc-400">{item.context}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-zinc-400">
                <span>Monarch Audit Corpus · Verified Dec 2026</span>
                <Link className="font-medium text-gold-light hover:underline" to="/work">
                  % Retained Net Yield · Formulas →
                </Link>
              </div>
            </div>
          </div>

          {/* 4 Bottom Pillar Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border-subtle/80 pt-6 sm:grid-cols-2 lg:grid-cols-4">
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
    </EditableSection>
  );
}
