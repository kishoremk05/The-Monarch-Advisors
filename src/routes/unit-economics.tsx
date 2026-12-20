import { createFileRoute } from "@tanstack/react-router";
import { MonarchCaseBriefings } from "@/components/monarch-case-briefings";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";
import { MonarchSimulator } from "@/components/monarch-simulator";

export const Route = createFileRoute("/unit-economics")({
  head: () => ({
    meta: [
      { title: "Unit Economics & M&A Technical Due Diligence — The Monarch Advisors" },
      {
        name: "description",
        content:
          "GGR-to-NGR leakage audits, buy-side M&A technical due diligence, and valuation multiple expansion to 10x–12x EV/EBITDA.",
      },
    ],
  }),
  component: UnitEconomicsPage,
});

function UnitEconomicsPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="& Technical Due Diligence"
        badges={["10x–12x EV/EBITDA Target", "+480bps EBITDA", "Buy-Side & Sell-Side"]}
        description="Independent buy-side and sell-side technical due diligence examining PAM systems, software IP rights, rev-share encumbrances, database hygiene, and cohort durability."
        eyebrow="02 · M&A & Valuation"
        title="Unit Economics"
      />
      <MonarchSimulator />
      <MonarchCaseBriefings />
    </MonarchPageShell>
  );
}
