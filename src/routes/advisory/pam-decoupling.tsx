import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/advisory/pam-decoupling")({
  head: () => ({
    meta: [
      { title: "PAM Decoupling & Royalty Elimination — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Strangler-fig PAM decoupling to eliminate 3%–8% variable GGR vendor taxes, restore IP sovereignty, and reduce core latency.",
      },
    ],
  }),
  component: PamDecouplingPage,
});

const comparisonRows = [
  {
    dimension: "Software Royalties",
    turnkey: "3%–8% variable GGR tax",
    sovereign: "Fixed modular core (-62% overhead)",
  },
  {
    dimension: "Payment Auth Yield",
    turnkey: "Single-acquirer drop-offs",
    sovereign: "<400ms cascading failover (+15%–21%)",
  },
  {
    dimension: "CRM Promo Latency",
    turnkey: "Batch bonus blasts",
    sovereign: "Sub-second holdout gating (-28% leakage)",
  },
  {
    dimension: "Data Sovereignty",
    turnkey: "Vendor-gated reporting",
    sovereign: "Owned real-time BI warehouse",
  },
  {
    dimension: "Release Velocity",
    turnkey: "Quarterly vendor queues",
    sovereign: "10x headless CI/CD deployment",
  },
] as const;

function PamDecouplingPage() {
  const [monthlyGgr, setMonthlyGgr] = useState(2.5);
  const [royaltyPct, setRoyaltyPct] = useState(5.5);

  const annualLeakageM = (monthlyGgr * 12 * (royaltyPct / 100)).toFixed(2);
  const netRecoveryM = (monthlyGgr * 12 * ((royaltyPct - 1.5) / 100)).toFixed(2);
  const threeYearUpliftM = (parseFloat(netRecoveryM) * 3 * 1.15).toFixed(2);

  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="& Royalty Elimination"
        badges={["-62% PAM Overhead", "0% Variable GGR Tax", "Strangler-Fig Migration"]}
        description="Technical evaluation of monolithic PAM dependencies, headless frontend decoupling, sportsbook odds latency (<100ms), and independent data warehouses."
        eyebrow="03 · Systems & PAM Design"
        title="PAM Decoupling"
      />

      {/* Interactive Calculator */}
      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-white/10 bg-[#111114] p-6 sm:p-8 lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                Interactive Calculator
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-zinc-100">
                PAM Royalty Leakage Estimator
              </h2>

              <div className="mt-6 space-y-6">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-300">Monthly GGR</span>
                    <span className="font-serif text-base font-medium text-gold-light">
                      ${monthlyGgr.toFixed(1)}M
                    </span>
                  </div>
                  <input
                    className="mt-2 h-2 w-full cursor-pointer accent-[#D4AF37]"
                    max={15}
                    min={0.5}
                    onChange={(e) => setMonthlyGgr(parseFloat(e.target.value))}
                    step={0.5}
                    type="range"
                    value={monthlyGgr}
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-300">Current Turnkey Royalty %</span>
                    <span className="font-serif text-base font-medium text-gold-light">
                      {royaltyPct.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    className="mt-2 h-2 w-full cursor-pointer accent-[#D4AF37]"
                    max={10}
                    min={2.5}
                    onChange={(e) => setRoyaltyPct(parseFloat(e.target.value))}
                    step={0.5}
                    type="range"
                    value={royaltyPct}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
              <div className="rounded-lg border border-white/10 bg-[#111114] p-6">
                <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                  Annual Royalty Leakage
                </p>
                <p className="mt-3 font-serif text-3xl font-medium text-zinc-100">
                  ${annualLeakageM}M
                </p>
              </div>
              <div className="rounded-lg border border-gold/40 bg-[#111114] p-6">
                <p className="text-[11px] uppercase tracking-wider text-gold">
                  1-Yr Net EBITDA Recovery
                </p>
                <p className="mt-3 font-serif text-3xl font-medium text-gold-light">
                  +${netRecoveryM}M
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#111114] p-6">
                <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                  3-Yr Valuation Uplift
                </p>
                <p className="mt-3 font-serif text-3xl font-medium text-gold-light">
                  +${threeYearUpliftM}M
                </p>
              </div>
            </div>
          </div>

          {/* Architecture Comparison Table */}
          <div className="mt-12 overflow-x-auto rounded-lg border border-white/10 bg-[#111114]">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-white/10 bg-obsidian text-[11px] uppercase tracking-wider text-gold">
                <tr>
                  <th className="px-6 py-4 font-medium">Architecture Dimension</th>
                  <th className="px-6 py-4 font-medium">Monolithic Turnkey</th>
                  <th className="px-6 py-4 font-medium">Sovereign Decoupled PAM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs">
                {comparisonRows.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-6 py-4 font-serif text-sm font-medium text-zinc-100">
                      {row.dimension}
                    </td>
                    <td className="px-6 py-4 text-zinc-400">{row.turnkey}</td>
                    <td className="px-6 py-4 font-medium text-gold-light">{row.sovereign}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
