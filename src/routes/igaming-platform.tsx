import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/igaming-platform")({
  head: () => ({
    meta: [
      { title: "iGaming Platform Architecture — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Headless frontends, core wallet decoupling, sub-100ms sportsbook pipelines, and 2026 platform provider evaluation.",
      },
    ],
  }),
  component: IgamingPlatformPage,
});

const architectureLayers = [
  {
    layer: "01 · Headless Presentation",
    title: "Edge-Rendered Brand Frontends",
    desc: "React/Next.js and TanStack frontends decoupled from monolithic PAM templates for sub-second UX and instant A/B experimentation.",
  },
  {
    layer: "02 · Core Wallet & Ledger",
    title: "Seamless Multi-Currency Wallet",
    desc: "Atomic ledger architecture supporting real-time ring-fenced liquidity across UKGC, Ontario AGCO, and EU jurisdictions.",
  },
  {
    layer: "03 · Sportsbook & Aggregator",
    title: "<100ms Odds & Feed Pipelines",
    desc: "Independent odds-feed ingestion and game-aggregator routing without vendor-imposed latency bottlenecks.",
  },
  {
    layer: "04 · Sovereign BI Warehouse",
    title: "Owned Player & Telemetry Lake",
    desc: "Real-time event streaming (Kafka/ClickHouse) giving operators direct access to cohort LTV, churn, and bonus arbitrage signals.",
  },
] as const;

function IgamingPlatformPage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Architecture"
        badges={["Headless Frontends", "Core Wallets", "<100ms Odds Latency"]}
        description="From monolithic white-label stacks to elastic, modular ecosystems: architectural blueprints and 2026 platform provider evaluations built for sovereign scale."
        eyebrow="03 · Systems Engineering"
        title="Platform"
      />
      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {architectureLayers.map((item) => (
              <article
                className="rounded-lg border border-white/10 bg-[#111114] p-7"
                key={item.layer}
              >
                <p className="font-mono text-[11px] text-gold">{item.layer}</p>
                <h2 className="mt-2 font-serif text-xl font-medium text-zinc-100">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
