import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/decision-ai")({
  head: () => ({
    meta: [
      { title: "Decision AI & Risk Telemetry — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Predictive fraud scoring, edge telemetry, bot mitigation, and <400ms multi-acquirer payment failover cascades.",
      },
    ],
  }),
  component: DecisionAiPage,
});

const riskModules = [
  {
    code: "01 · Cashier Cascades",
    title: "<400ms Multi-Acquirer Failover",
    metric: "+15% to +21% Approval Lift",
    detail:
      "Dynamic BIN/rail routing across Pix + instant CPF validation, Interac, and OpenBanking to eliminate single-acquirer drop-offs.",
  },
  {
    code: "02 · Fraud & Bot Telemetry",
    title: "Predictive Edge Risk Scoring",
    metric: "<45ms Evaluation",
    detail:
      "Real-time device fingerprinting, velocity anomalies, and bonus-syndicate graph detection prior to wallet settlement.",
  },
  {
    code: "03 · Chargeback Controls",
    title: "Pre-Settlement KYC Friction Tuning",
    metric: "-42% False Declines",
    detail:
      "Risk-tiered verification triggers that keep genuine VIP deposits frictionless while isolating high-risk payment corridors.",
  },
] as const;

function DecisionAiPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="& Risk Controls"
        badges={["<400ms Cashier Failover", "Predictive Fraud AI", "Edge Telemetry"]}
        description="Predictive fraud scoring, edge telemetry, bot mitigation, and multi-acquirer cashier cascades engineered to protect gross margin and lift deposit authorization."
        eyebrow="Operations & AI"
        title="Decision AI"
      />

      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {riskModules.map((mod) => (
              <article
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-7"
                key={mod.code}
              >
                <div>
                  <p className="font-mono text-[11px] text-gold">{mod.code}</p>
                  <h2 className="mt-2 font-serif text-xl font-medium text-zinc-100">{mod.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{mod.detail}</p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 font-serif text-lg text-gold-light">
                  {mod.metric}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
