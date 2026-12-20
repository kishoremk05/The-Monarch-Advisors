import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/fractional-cmo-coo")({
  head: () => ({
    meta: [
      { title: "Fractional CMO & COO Leadership — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Embedded C-level growth, P&L command, affiliate governance, and operational execution for iGaming operators.",
      },
    ],
  }),
  component: FractionalCmoCooPage,
});

const commandScope = [
  {
    title: "A–Z Casino & Sportsbook P&L Command",
    detail:
      "Full ownership of gross-to-net conversion, marketing payback periods, and quarterly board EBITDA targets.",
  },
  {
    title: "Affiliate & Acquisition Governance",
    detail:
      "Restructuring CPA, Rev-Share, and Hybrid deals to eliminate negative carryover traps and attribution fraud.",
  },
  {
    title: "Lean Team & Vendor Structuring",
    detail:
      "Replacing bloated agency retainers with accountable internal pods and 0% commission vendor oversight.",
  },
  {
    title: "M&A & Exit Readiness",
    detail:
      "Cleaning ledgers, IP ownership, and compliance documentation to lift valuation ceilings from 6x to 10x–12x EV/EBITDA.",
  },
] as const;

function FractionalCmoCooPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Leadership"
        badges={["12 Months · Quarterly Gates", "From €5,000 / mo + Performance", "Bilateral NDA"]}
        description="Embedded remote C-suite command overseeing A–Z casino, sportsbook, and affiliate operations, lean team structuring, vendor governance, and quarterly board roadmaps."
        eyebrow="01 · Fractional C-Suite"
        title="Fractional CMO & COO"
      />

      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {commandScope.map((item) => (
              <article
                className="rounded-lg border border-white/10 bg-[#111114] p-7"
                key={item.title}
              >
                <h2 className="font-serif text-xl font-medium text-gold-light">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 rounded-lg border border-gold/30 bg-obsidian p-7 md:grid-cols-4">
            {[
              { phase: "Week 1", title: "Understand & Audit", desc: "P&L, PAM & cashier baseline" },
              { phase: "Weeks 2–3", title: "Analyze & Model", desc: "Leakage map & 90-day plan" },
              {
                phase: "Months 1–3",
                title: "Execute & Decouple",
                desc: "CRM gating & affiliate reset",
              },
              { phase: "Continuous", title: "Scale & Yield", desc: "Quarterly board governance" },
            ].map((stage) => (
              <div key={stage.phase}>
                <p className="font-mono text-[11px] text-gold">{stage.phase}</p>
                <h3 className="mt-1 font-serif text-lg text-zinc-100">{stage.title}</h3>
                <p className="mt-1 text-xs text-zinc-400">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
