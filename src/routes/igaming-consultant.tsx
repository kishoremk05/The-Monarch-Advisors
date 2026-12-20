import { createFileRoute } from "@tanstack/react-router";
import { MonarchDiagnostics } from "@/components/monarch-diagnostics";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/igaming-consultant")({
  head: () => ({
    meta: [
      { title: "iGaming Consultant & Fractional CMO/COO — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Vendor-neutral iGaming consulting, Fractional CMO/COO leadership, PAM decoupling, and M&A technical due diligence by The Monarch Advisors.",
      },
    ],
  }),
  component: IgamingConsultantPage,
});

const systemNodes = [
  { step: "01", label: "Strategy", detail: "Board P&L & capital allocation" },
  { step: "02", label: "Markets ↔ Product", detail: "Statutory fit & localized UX" },
  { step: "03", label: "Growth ↔ CRM", detail: "Affiliate ROI & MBU holdout gating" },
  { step: "04", label: "Payments ↔ Ops", detail: "<400ms multi-acquirer cascades" },
  { step: "05", label: "Data & Tech", detail: "Sovereign PAM & BI telemetry" },
  { step: "06", label: "P&L Yield", detail: "18%–25% net cash · 10x–12x exit" },
] as const;

const ninePillars = [
  "Strategy & P&L",
  "Operations",
  "Product",
  "Growth",
  "CRM & Lifecycle",
  "Payments",
  "Market Expansion",
  "M&A & Transformation",
  "AI & Automation",
] as const;

const proofLedger = [
  {
    pillar: "Royalty Mitigation",
    claim: "Eliminated 3%–8% variable GGR PAM royalties via strangler-fig decoupling",
    evidence: "Audited PAM Ledger & Vendor Contract Cutover",
    status: "VERIFIED",
  },
  {
    pillar: "Checkout Yield",
    claim: "+15% to +21% deposit authorization lift across LatAm & North America",
    evidence: "<400ms Cascading Rail Telemetry (Pix/CPF & Interac)",
    status: "VERIFIED",
  },
  {
    pillar: "CRM Discipline",
    claim: "-28% promotional bonus leakage & +34% M6 VIP retention",
    evidence: "Universal 5%–10% Holdout Cohort Audit",
    status: "VERIFIED",
  },
  {
    pillar: "Core Latency",
    claim: "2.5s → 45ms sportsbook & wallet API response improvement",
    evidence: "Edge Telemetry & Kafka Event Core Cutover",
    status: "DOCUMENTED",
  },
  {
    pillar: "Exit Valuation",
    claim: "Transitioned white-label entities from 6x ceiling to 10x–12x EV/EBITDA",
    evidence: "Buy-Side M&A Technical & IP Diligence Dossier",
    status: "VERIFIED",
  },
] as const;

function IgamingConsultantPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="& Systems Advisory"
        badges={[
          "12+ Years C-Level Tenure",
          "Former GM / COO / CMO",
          "0.00% Vendor Kickbacks",
          "Bilateral NDA Governance",
        ]}
        description="Vendor-neutral iGaming consulting, Fractional CMO/COO leadership, PAM decoupling, data telemetry, and M&A technical due diligence by The Monarch Advisors."
        eyebrow="01 · Systems-First Advisory"
        title="Independent iGaming Consultant"
      />

      {/* System Dynamics */}
      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            01 · Systems-First Thinking
          </p>
          <h2 className="mt-2 font-serif text-2xl font-medium text-zinc-100 sm:text-3xl">
            &ldquo;I don&apos;t see departments. I see systems.&rdquo;
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {systemNodes.map((node) => (
              <div className="rounded border border-white/10 bg-[#111114] p-4" key={node.step}>
                <p className="font-mono text-[10px] text-gold">{node.step}</p>
                <p className="mt-1.5 font-serif text-base font-medium text-zinc-100">
                  {node.label}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{node.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              02 · 9 Operating Pillars
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {ninePillars.map((pillar) => (
                <span
                  className="rounded border border-white/10 bg-obsidian px-4 py-2 text-xs font-medium text-zinc-200"
                  key={pillar}
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Proof Ledger */}
      <section className="border-b border-border-subtle/60 bg-obsidian py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            03 · Institutional Proof Ledger
          </p>
          <h2 className="mt-2 font-serif text-2xl font-medium text-zinc-100 sm:text-3xl">
            Audited Operational Claims &amp; Verification Anchors
          </h2>
          <div className="mt-8 overflow-x-auto rounded-lg border border-white/10 bg-[#111114]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-white/10 bg-charcoal text-[11px] uppercase tracking-wider text-gold">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Pillar</th>
                  <th className="px-5 py-3.5 font-medium">Verified Outcome</th>
                  <th className="px-5 py-3.5 font-medium">Evidence Anchor</th>
                  <th className="px-5 py-3.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs">
                {proofLedger.map((row) => (
                  <tr key={row.pillar}>
                    <td className="px-5 py-4 font-serif text-sm font-medium text-zinc-100">
                      {row.pillar}
                    </td>
                    <td className="px-5 py-4 text-zinc-300">{row.claim}</td>
                    <td className="px-5 py-4 text-zinc-400">{row.evidence}</td>
                    <td className="px-5 py-4">
                      <span className="rounded bg-gold/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-gold-light">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <MonarchDiagnostics />
    </MonarchPageShell>
  );
}
