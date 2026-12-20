import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { EditableSection } from "@/admin/editable-section";
import { sectorUnitModels } from "@/components/monarch-igaming-data";
import { usePageSectionContent } from "@/hooks/use-cms";

const simulatorDefaults = {
  eyebrow: "Applied Sector Model",
  description:
    "Illustrative sector inputs showing how tax rates, acquisition payback, and platform royalty splits affect unit economics. Actual figures vary by market.",
  ctaLabel: "Examine Unit Economics",
};

export function MonarchSimulator() {
  const { data: copy, isVisible } = usePageSectionContent("/", "simulator", simulatorDefaults);
  const [sector, setSector] = useState<"Sportsbook" | "Casino">("Sportsbook");
  const [monthlyGgrM, setMonthlyGgrM] = useState(2.5);

  const unit = sectorUnitModels[sector];
  const annualGgrK = monthlyGgrM * 1000 * 12;
  const baselineFeeK = Math.round(annualGgrK * 0.055);
  const modularFeeK = Math.round(annualGgrK * 0.02);
  const savingsK = baselineFeeK - modularFeeK;
  const monthlyBaselineK = Math.round(monthlyGgrM * 1000 * 0.055 * 10) / 10;

  return (
    <EditableSection
      defaultContent={simulatorDefaults}
      isVisible={isVisible}
      route="/"
      sectionKey="simulator"
      title="Royalty Sensitivity Simulator"
    >
      <section
        className="border-b border-zinc-200 bg-[#F5F5F3] py-20 text-[#09090B] lg:py-24"
        id="royalty-simulator"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Applied Sector Model */}
            <div className="rounded-lg border border-zinc-200 bg-white p-5 sm:p-8 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9A7B2C]">
                  {copy.eyebrow}
                </p>
                <div className="inline-flex rounded border border-zinc-300 bg-[#F5F5F3] p-0.5 text-xs">
                  {(["Sportsbook", "Casino"] as const).map((tab) => (
                    <button
                      className={`cursor-pointer rounded px-3 py-1 font-medium transition-colors ${
                        sector === tab
                          ? "bg-[#09090B] text-[#E2C275]"
                          : "text-[#52525B] hover:text-[#09090B]"
                      }`}
                      key={tab}
                      onClick={() => setSector(tab)}
                      type="button"
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#52525B]">
                Illustrative sector inputs showing how tax rates, acquisition payback, and platform
                royalty splits affect unit economics. Actual figures vary by market.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#71717A]">Ref. Hold %</p>
                  <p className="mt-1 font-serif text-3xl font-medium text-[#09090B]">{unit.hold}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#71717A]">
                    Ref. CAC (USD)
                  </p>
                  <p className="mt-1 font-serif text-3xl font-medium text-[#09090B]">{unit.cac}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#71717A]">
                    Ref. LTV (USD)
                  </p>
                  <p className="mt-1 font-serif text-3xl font-medium text-[#09090B]">{unit.ltv}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#71717A]">
                    Ref. Payback (Mo)
                  </p>
                  <p className="mt-1 font-serif text-3xl font-medium text-[#09090B]">
                    {unit.payback}
                  </p>
                </div>
              </div>
            </div>

            {/* Royalty Sensitivity Simulator */}
            <div className="rounded-lg border border-zinc-200 bg-white p-5 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9A7B2C]">
                    Royalty Sensitivity Simulator
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-[#09090B]">
                    PAM Rev-Share vs. Sovereign Modular Core
                  </h2>
                </div>
                <span className="rounded bg-[#F5F5F3] px-3 py-1 text-[11px] font-medium text-[#52525B]">
                  Illustrative
                </span>
              </div>

              <div className="mt-7">
                <div className="flex items-center justify-between text-sm">
                  <label className="font-medium text-[#09090B]" htmlFor="ggr-slider">
                    Assumed Monthly GGR
                  </label>
                  <span className="font-serif text-xl font-semibold text-[#9A7B2C]">
                    ${monthlyGgrM.toFixed(2)}M
                  </span>
                </div>
                <input
                  className="mt-3 h-2 w-full cursor-pointer accent-[#9A7B2C]"
                  id="ggr-slider"
                  max={10}
                  min={0.5}
                  onChange={(e) => setMonthlyGgrM(parseFloat(e.target.value))}
                  step={0.25}
                  type="range"
                  value={monthlyGgrM}
                />
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded border border-zinc-200 bg-[#F5F5F3] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#71717A]">
                    Baseline (5.5% GGR)
                  </p>
                  <p className="mt-2 font-serif text-xl font-medium text-[#09090B]">
                    ${monthlyBaselineK.toLocaleString()}k/mo
                  </p>
                  <p className="mt-0.5 text-xs text-[#52525B]">
                    (${baselineFeeK.toLocaleString()}k/yr)
                  </p>
                </div>
                <div className="rounded border border-zinc-200 bg-[#F5F5F3] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#71717A]">
                    Modular Target (2.0% GGR)
                  </p>
                  <p className="mt-2 font-serif text-xl font-medium text-[#09090B]">
                    ${modularFeeK.toLocaleString()}k/yr
                  </p>
                </div>
                <div className="rounded border border-[#D4AF37]/50 bg-[#09090B] p-4 text-zinc-100">
                  <p className="text-[11px] uppercase tracking-wider text-[#E2C275]">
                    Gross Fee Difference
                  </p>
                  <p className="mt-2 font-serif text-2xl font-medium text-[#D4AF37]">
                    ${savingsK.toLocaleString()}k/yr
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5">
                <p className="max-w-lg text-[11px] leading-relaxed text-[#71717A]">
                  Assumptions: Compares 5.5% GGR rev-share versus an illustrative 2.0% licensing
                  rate across 12 months before setup or engineering costs.
                </p>
                <Link
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#9A7B2C] hover:text-[#09090B]"
                  to="/work"
                >
                  <span>Examine Unit Economics</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </EditableSection>
  );
}
