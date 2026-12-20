import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";
import { MonarchRegulatory } from "@/components/monarch-regulatory";

export const Route = createFileRoute("/markets/")({
  head: () => ({
    meta: [
      { title: "iGaming Market Intelligence Matrix — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Global GTM matrix for Tier-1 iGaming operators. Analyze tax rates, TAM, payment rails, and statutory compliance requirements by jurisdiction.",
      },
    ],
  }),
  component: MarketsIndexPage,
});

function MarketsIndexPage() {
  const [annualGgrM, setAnnualGgrM] = useState(20);
  const [activePlayers, setActivePlayers] = useState(12000);
  const [blendedCac, setBlendedCac] = useState(350);
  const [taxRatePct, setTaxRatePct] = useState(20);

  const taxCostM = annualGgrM * (taxRatePct / 100);
  const acqCostM = (activePlayers * blendedCac) / 1_000_000;
  const infraCostM = annualGgrM * 0.06;
  const netYieldM = Math.max(0, annualGgrM - taxCostM - acqCostM - infraCostM);
  const netMarginPct = annualGgrM > 0 ? (netYieldM / annualGgrM) * 100 : 0;
  const grade = netMarginPct >= 45 ? "GRADE A" : netMarginPct >= 28 ? "GRADE B" : "GRADE C";

  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Matrix."
        badges={["5 Tier-1 Hubs", "Stress-Test Simulator", "Primary-Source Filings"]}
        description="Global GTM matrix for Tier-1 iGaming operators and private equity. Analyze statutory tax rates, TAM, payment rails, and contribution margin sensitivities before capital is committed."
        eyebrow="Global Intelligence Hub · Regulatory Matrix"
        title="Jurisdictional GTM"
      />

      {/* Stress-Test Margin Simulator */}
      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-white/10 bg-[#111114] p-6 sm:p-8 lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                Stress-Test Operational Parameters
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-zinc-100">
                Jurisdictional Contribution Margin Simulator
              </h2>

              <div className="mt-6 space-y-5 text-xs">
                <div>
                  <div className="flex justify-between">
                    <span className="text-zinc-300">Est. Annual GGR</span>
                    <span className="font-serif text-base text-gold-light">
                      ${annualGgrM.toFixed(1)}M
                    </span>
                  </div>
                  <input
                    className="mt-2 h-2 w-full cursor-pointer accent-[#D4AF37]"
                    max={100}
                    min={5}
                    onChange={(e) => setAnnualGgrM(parseFloat(e.target.value))}
                    step={5}
                    type="range"
                    value={annualGgrM}
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <span className="text-zinc-300">Statutory Tax Rate (%)</span>
                    <span className="font-serif text-base text-gold-light">{taxRatePct}%</span>
                  </div>
                  <input
                    className="mt-2 h-2 w-full cursor-pointer accent-[#D4AF37]"
                    max={51}
                    min={10}
                    onChange={(e) => setTaxRatePct(parseInt(e.target.value, 10))}
                    step={1}
                    type="range"
                    value={taxRatePct}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400" htmlFor="mkt-players">
                      Active Players
                    </label>
                    <input
                      className="mt-1.5 w-full rounded border border-white/10 bg-obsidian px-3 py-2 text-sm text-zinc-100"
                      id="mkt-players"
                      onChange={(e) =>
                        setActivePlayers(Math.max(1000, Number(e.target.value) || 0))
                      }
                      type="number"
                      value={activePlayers}
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400" htmlFor="mkt-cac">
                      Blended CAC ($)
                    </label>
                    <input
                      className="mt-1.5 w-full rounded border border-white/10 bg-obsidian px-3 py-2 text-sm text-zinc-100"
                      id="mkt-cac"
                      onChange={(e) => setBlendedCac(Math.max(50, Number(e.target.value) || 0))}
                      type="number"
                      value={blendedCac}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-gold/30 bg-[#111114] p-6 sm:p-8 lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                    Dynamic Yield
                  </p>
                  <p className="mt-2 font-serif text-3xl font-medium text-gold-light">
                    ${netYieldM.toFixed(2)}M
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">Net Margin</p>
                  <p className="mt-2 font-serif text-3xl font-medium text-zinc-100">
                    {netMarginPct.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">Yield Grade</p>
                  <p className="mt-2 font-serif text-2xl font-medium text-gold">{grade}</p>
                </div>
              </div>

              <div className="mt-6 rounded border border-white/10 bg-obsidian p-4 font-mono text-xs text-zinc-300">
                Net Contribution = GGR × (1 − Statutory Tax% − Processing% − Royalty%) − CPA Spend
              </div>
            </div>
          </div>
        </div>
      </section>

      <MonarchRegulatory />
    </MonarchPageShell>
  );
}
