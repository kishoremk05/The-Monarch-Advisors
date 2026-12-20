import { createFileRoute } from "@tanstack/react-router";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";

export const Route = createFileRoute("/crm-lifecycle")({
  head: () => ({
    meta: [
      { title: "CRM & Lifecycle Discipline — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Holdout-gated CRM testing, Marginal Bonus Utility (MBU) discipline, and +34% M6 VIP retention.",
      },
    ],
  }),
  component: CrmLifecyclePage,
});

const crmPillars = [
  {
    title: "Universal 5%–10% Holdout Groups",
    metric: "-28% Bonus Leakage",
    desc: "Every promotional campaign is benchmarked against a clean control cohort so bonus spend only funds genuine incremental NGR.",
  },
  {
    title: "Sub-Second Active-Session Gating",
    metric: "<100ms Decisioning",
    desc: "Trigger personalized retention interventions during live sessions rather than sending stale batch email blasts.",
  },
  {
    title: "VIP Cohort Durability",
    metric: "+34% M6 Retention",
    desc: "Align CRM incentives with Marginal Bonus Utility (MBU) thresholds to suppress arbitrage syndicates and lift long-term LTV.",
  },
] as const;

function CrmLifecyclePage() {
  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="& Retention"
        badges={["5%–10% Holdout Testing", "MBU Discipline", "+34% M6 VIP Retention"]}
        description="High-margin affiliate structuring and sub-second active-session CRM gating to separate genuine player LTV from promotional waste."
        eyebrow="Operations & AI"
        title="CRM & Lifecycle"
      />
      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {crmPillars.map((item) => (
              <article
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-7"
                key={item.title}
              >
                <div>
                  <h2 className="font-serif text-xl font-medium text-zinc-100">{item.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 font-serif text-xl text-gold-light">
                  {item.metric}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
