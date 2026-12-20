import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Research Methodology & Quantitative Models — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Primary-source regulatory verification, PAM royalty formulas, Marginal Bonus Utility (MBU) math, and independence standards.",
      },
    ],
  }),
  component: MethodologyPage,
});

const evidenceTiers = [
  {
    tier: "Tier 1 · Verified Statutory Fact",
    basis:
      "Official government gazettes, regulator notices (UKGC, AGCO, DOU), and statutory tax filings.",
    examples: "UK 40% RGD (Apr 2026), Brazil MP 1.394/2026 prohibition, Ontario ~20% AGGR.",
  },
  {
    tier: "Tier 2 · Operational Benchmark",
    basis:
      "Direct contract audits, payment gateway telemetry, and anonymized operator cohort ledgers.",
    examples: "+15%–21% cashier approval lift, -28% bonus leakage, -62% PAM software overhead.",
  },
  {
    tier: "Tier 3 · Illustrative Analytical Model",
    basis:
      "Explicitly disclosed sensitivity formulas used in interactive simulators and board stress tests.",
    examples: "Royalty Sensitivity Simulator (5.5% vs 2.0% GGR) & Stress-Test Margin Simulator.",
  },
] as const;

const mathModels = [
  {
    name: "PAM Decoupling Royalty Delta",
    formula:
      "Annual Royalty = (Monthly GGR × 12) × Royalty%; Net Recovery = Annual Royalty − Fixed Sovereign Infra Baseline",
  },
  {
    name: "Marginal Bonus Utility (MBU) Gating",
    formula:
      "MBU = (ΔRev − Cost) / LTV; Annual Leakage = (Monthly Bonus Budget × 12) × Leakage%; Est. EBITDA Recovery = Annual Leakage × 72%",
  },
  {
    name: "Jurisdictional GTM Contribution Margin",
    formula:
      "Net Margin = GGR × (1 − Statutory Tax% − Payment Processing% − Platform Royalty%) − Acquisition Spend (CPA)",
  },
  {
    name: "Platform Run-Rate Cost Split",
    formula:
      "Annual Run-Rate = PAM Licensing (2%–5% GGR) + Game Aggregator (10%–22% GGR) + Payment Processing (1.5%–3.5% GGR) + Setup/Support",
  },
] as const;

function MethodologyPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Source Verification & Formulas"
        badges={["Last Reviewed Dec 2026", "Zero Vendor Commissions", "Tier 1–3 Evidence"]}
        description="Every market study, technical evaluation, and financial model separates verified facts from modeling assumptions, free from vendor commissions or hidden incentives."
        eyebrow="Evidence Protocol & Quantitative Standards"
        title="Research Methodology,"
      />

      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            01 · Evidence Classification
          </p>
          <h2 className="mt-2 font-serif text-2xl font-medium text-zinc-100 sm:text-3xl">
            Three-Tier Evidence Verification Protocol
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {evidenceTiers.map((item) => (
              <article
                className="rounded-lg border border-white/10 bg-[#111114] p-6"
                key={item.tier}
              >
                <p className="font-mono text-xs text-gold">{item.tier}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.basis}</p>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs text-zinc-400">
                  <strong className="text-zinc-200">Examples:</strong> {item.examples}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-16 text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            02 · Disclosed Mathematical Models
          </p>
          <h2 className="mt-2 font-serif text-2xl font-medium text-zinc-100 sm:text-3xl">
            Reference Formulas Behind Interactive Simulators
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {mathModels.map((model) => (
              <div className="rounded-lg border border-white/10 bg-[#111114] p-6" key={model.name}>
                <h3 className="font-serif text-lg font-medium text-gold-light">{model.name}</h3>
                <p className="mt-3 rounded border border-white/10 bg-obsidian p-3 font-mono text-xs leading-relaxed text-zinc-300">
                  {model.formula}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
