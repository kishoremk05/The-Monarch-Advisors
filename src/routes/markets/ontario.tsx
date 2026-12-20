import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/markets/ontario")({
  head: () => ({
    meta: [
      { title: "Ontario AGCO / iGO Compliance Dossier — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Ontario AGCO Registrar's Standards (Std. 2.05) and iGaming Ontario operating agreement analysis (~20% AGGR, Interac rails, ring-fenced liquidity).",
      },
    ],
  }),
  component: OntarioMarketPage,
});

function OntarioMarketPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Compliance Dossier"
        badges={["Status: OPEN", "~20% AGGR Share", "$100k CAD/yr Fee", "15.6M Population"]}
        description="Open commercial iGaming market regulated by the AGCO under iGaming Ontario operating agreements. Requires ring-fenced liquidity, Interac payment orchestration, and strict inducement compliance."
        eyebrow="AGCO Registrar's Standards (Std. 2.05) · iGO Agreement"
        title="Ontario AGCO / iGO"
      />
      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                label: "Tax & Fee Baseline",
                value: "~20% AGGR + $100k CAD/yr",
                note: "iGO revenue share + annual registration",
              },
              {
                label: "Cashier Rails",
                value: "Interac e-Transfer & Cards",
                note: "<400ms multi-acquirer failover recommended",
              },
              {
                label: "Marketing Rules",
                value: "Std. 2.05 Inducement Ban",
                note: "Prohibits broad public bonus advertising",
              },
            ].map((card) => (
              <div className="rounded-lg border border-white/10 bg-[#111114] p-6" key={card.label}>
                <p className="text-[11px] uppercase tracking-wider text-gold">{card.label}</p>
                <p className="mt-2 font-serif text-xl font-medium text-zinc-100">{card.value}</p>
                <p className="mt-2 text-xs text-zinc-400">{card.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
