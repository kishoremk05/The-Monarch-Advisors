import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { EditableSection } from "@/admin/editable-section";
import { jurisdictions, statutoryBriefs } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";

const regulatoryDefaults = {
  eyebrow: "Statutory Tracking · Jurisdictional Briefings",
  headline: "Regulatory Intelligence",
  description:
    "Primary-source regulatory intelligence across major licensed jurisdictions, tracking statutory tax burdens, licensing conditions, and unit-economic sensitivities before capital is committed.",
  ctaLabel: "Explore Market Dossiers",
};

export function MonarchRegulatory() {
  const { data: copy, isVisible } = usePageSectionContent("/", "regulatory", regulatoryDefaults);
  const [selectedId, setSelectedId] = useState<string>(jurisdictions[0].id);
  const active = jurisdictions.find((j) => j.id === selectedId) ?? jurisdictions[0];

  return (
    <EditableSection
      defaultContent={regulatoryDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="regulatory"
      title="Regulatory Intelligence"
    >
      <section className="border-b border-border-subtle/60 bg-obsidian py-20 lg:py-24" id="markets">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                {copy.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
                {copy.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{copy.description}</p>
            </div>
            <Link
              className="inline-flex w-fit items-center gap-2 rounded border border-gold/40 bg-charcoal px-5 py-2.5 text-xs font-medium text-gold-light transition-colors hover:border-gold hover:bg-gold/10"
              to="/markets"
            >
              <span>{copy.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: "5 Hubs", label: "Jurisdictions Indexed" },
              { value: "4 Briefs", label: "Statutory Summaries" },
              { value: "Primary-Source", label: "Verified Legislation & Rules" },
              { value: "Independent", label: "Zero Vendor Affiliations" },
            ].map((stat) => (
              <div className="rounded border border-white/10 bg-[#111114] p-4" key={stat.value}>
                <p className="font-serif text-lg font-medium text-gold-light">{stat.value}</p>
                <p className="mt-1 text-xs text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Interactive Jurisdiction Selector */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-400">
                Statutory Gaming Tax Burden &amp; Market Status
              </p>
              {jurisdictions.map((j) => {
                const isSelected = j.id === selectedId;
                return (
                  <button
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg border p-4 text-left transition-colors ${
                      isSelected
                        ? "border-gold bg-charcoal"
                        : "border-white/10 bg-[#111114] hover:border-gold/40"
                    }`}
                    key={j.id}
                    onClick={() => setSelectedId(j.id)}
                    type="button"
                  >
                    <div>
                      <p className="font-serif text-base font-medium text-zinc-100">{j.name}</p>
                      <p className="mt-1 text-xs text-zinc-400">{j.taxSummary}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded px-2.5 py-1 text-[10px] font-semibold tracking-wider ${
                        j.status === "PROHIBITED"
                          ? "bg-red-500/15 text-red-400"
                          : j.status === "REGULATED"
                            ? "bg-gold/15 text-gold-light"
                            : "bg-emerald-500/15 text-emerald-400"
                      }`}
                    >
                      {j.status}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-5 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-zinc-100">{active.name}</h3>
                    <p className="mt-1 text-xs text-gold">{active.authority}</p>
                  </div>
                  <span className="rounded border border-gold/40 px-3 py-1 text-xs font-medium text-gold-light">
                    {active.status}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-zinc-300">{active.overview}</p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-500">Population</p>
                  <p className="mt-1 font-serif text-lg text-zinc-100">{active.population}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-500">Regime Model</p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">{active.regime}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-500">Tax Baseline</p>
                  <p className="mt-1 text-xs text-gold-light">{active.taxSummary}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Statutory Briefs */}
          <div className="mt-14">
            <p className="mb-6 text-xs font-medium uppercase tracking-widest text-gold">
              Regulatory &amp; Compliance Briefs
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {statutoryBriefs.map((brief) => (
                <article
                  className="rounded-lg border border-white/10 bg-[#111114] p-6"
                  key={brief.title}
                >
                  <p className="text-[10px] font-medium uppercase tracking-wider text-gold">
                    {brief.tag}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500">{brief.effective}</p>
                  <h3 className="mt-3 font-serif text-lg font-medium text-zinc-100">
                    {brief.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{brief.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </EditableSection>
  );
}
