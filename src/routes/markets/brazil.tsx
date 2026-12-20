import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/markets/brazil")({
  head: () => ({
    meta: [
      { title: "Brazil SPA/MF & MP 1.394/2026 Prohibition Dossier — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Primary-source analysis of Brazil's MP 1.394/2026 fixed-odds prohibition, superseded SPA/MF rules, Pix/CPF rails, and capital risk posture.",
      },
    ],
  }),
  component: BrazilMarketPage,
});

function BrazilMarketPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Prohibition Dossier"
        badges={["Status: PROHIBITED", "MP nº 1.394/2026", "Prior 12% GGR Suspended"]}
        description="Published in the Diário Oficial da União (25 Sep 2026), MP 1.394/2026 suspends commercial fixed-odds betting and online games, halts Law 14.790/2023 authorizations, and mandates player balance refunds."
        eyebrow="Brazil DOU & Congresso Nacional"
        title="Brazil SPA/MF & MP 1.394/2026"
      />
      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                label: "Statutory Status",
                value: "Suspended / Prohibited",
                note: "Extended 60 days on 11 Nov 2026",
              },
              {
                label: "Payment Rails (Historical)",
                value: "Pix + Instant CPF eKYC",
                note: "Mandatory player balance refund rules",
              },
              {
                label: "Board Risk Posture",
                value: "Capital Preservation",
                note: "Halt commercial deployment pending Congressional disposition",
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
